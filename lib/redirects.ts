import { createClient } from '@sanity/client'

// Initialize Sanity client
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: true,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2023-12-11',
})

export interface Redirect {
  source: string
  destination: string
  permanent: boolean
  transferParams: boolean
  matchType?: 'exact' | 'with-params'
}

export async function getRedirects(): Promise<Redirect[]> {
  try {
    const redirects = await client.fetch(
      `*[_type == "redirects" && active == true] {
          sources[],
          destination,
          permanent,
          active
      }`,
    )

    console.log('[DEBUG] FETCHING REDIRECTS FROM SANITY')

    if (!redirects) {
      return []
    }

    // Filter out redirects with invalid destinations
    const validRedirects = redirects.filter((redirect: any) => {
      const { destination } = redirect
      const isValid = destination && !destination.includes('(') && !destination.includes(')')

      if (!isValid) {
        console.warn(`Skipping redirect with invalid destination: ${destination}`)
      }

      return isValid
    })

    // Create redirects with automatic trailing slash handling and query param support
    const finalRedirects = validRedirects.flatMap(({ sources, destination, permanent }: any) =>
      sources.flatMap((src: string) => {
        const redirects: Redirect[] = []

        // Check if source has query parameters
        const hasQueryParams = src.includes('?')
        const [basePath, queryString] = src.split('?')

        if (hasQueryParams) {
          // For URLs with query params, create exact match
          redirects.push({
            source: src,
            destination: destination,
            permanent: typeof permanent === 'boolean' ? permanent : false,
            matchType: 'with-params',
            transferParams: false, // Don't transfer when explicitly defined
          })

          // Also create a version that matches just the path and transfers params
          redirects.push({
            source: basePath.endsWith('/') ? basePath : basePath + '/',
            destination: destination,
            permanent: typeof permanent === 'boolean' ? permanent : false,
            matchType: 'exact',
            transferParams: true,
          })

          if (!basePath.endsWith('/')) {
            redirects.push({
              source: basePath,
              destination: destination,
              permanent: typeof permanent === 'boolean' ? permanent : false,
              matchType: 'exact',
              transferParams: true,
            })
          }
        } else {
          // For URLs without query params, handle trailing slashes
          if (!src.endsWith('/')) {
            redirects.push({
              source: src + '/',
              destination: destination,
              permanent: typeof permanent === 'boolean' ? permanent : false,
              transferParams: true,
            })
          }

          if (src.endsWith('/') && src.length > 1) {
            redirects.push({
              source: src.slice(0, -1),
              destination: destination,
              permanent: typeof permanent === 'boolean' ? permanent : false,
              transferParams: true,
            })
          }

          redirects.push({
            source: src,
            destination: destination,
            permanent: typeof permanent === 'boolean' ? permanent : false,
            transferParams: true,
          })
        }

        return redirects
      }),
    )

    return finalRedirects
  } catch (error) {
    console.error('Error fetching redirects:', error)
    return []
  }
}

export function findRedirect(
  pathname: string,
  search: string,
  redirects: Redirect[],
): Redirect | null {
  // Normalize pathname - remove trailing slash for comparison (except root)
  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname

  // console.log(`[findRedirect] Original pathname: "${pathname}"`)
  // console.log(`[findRedirect] Normalized pathname: "${normalizedPathname}"`)
  // console.log(`[findRedirect] Search: "${search}"`)
  // console.log(`[findRedirect] Total redirects: ${redirects.length}`)

  // First try exact match with query params
  if (search) {
    const fullPath = normalizedPathname + search
    // console.log(`[findRedirect] Trying full path match: "${fullPath}"`)
    const exactMatch = redirects.find((redirect) => {
      // Normalize redirect source too
      const redirectPath = redirect.source.split('?')[0]
      const normalizedRedirectPath =
        redirectPath.length > 1 && redirectPath.endsWith('/')
          ? redirectPath.slice(0, -1)
          : redirectPath
      const normalizedSource =
        normalizedRedirectPath +
        (redirect.source.includes('?') ? '?' + redirect.source.split('?')[1] : '')

      const matches = redirect.matchType === 'with-params' && fullPath === normalizedSource
      if (redirect.source.includes('news-article')) {
        // console.log(`[findRedirect] Checking "${normalizedSource}" (matchType: ${redirect.matchType}) against "${fullPath}": ${matches}`)
      }
      return matches
    })
    if (exactMatch) {
      // console.log(`[findRedirect] Found exact match:`, exactMatch)
      return exactMatch
    }
  }

  // Then try pathname-only match
  // console.log(`[findRedirect] Trying pathname-only match: "${normalizedPathname}"`)
  const pathMatch = redirects.find((redirect) => {
    // Normalize redirect source
    const redirectPath = redirect.source.split('?')[0]
    const normalizedRedirectPath =
      redirectPath.length > 1 && redirectPath.endsWith('/')
        ? redirectPath.slice(0, -1)
        : redirectPath

    const matches = normalizedPathname === normalizedRedirectPath
    if (redirect.source.includes('news-article')) {
      // console.log(`[findRedirect] Checking "${normalizedRedirectPath}" against "${normalizedPathname}": ${matches}`)
    }
    return matches
  })

  if (pathMatch) {
    // console.log(`[findRedirect] Found path match:`, pathMatch)
  } else {
    // console.log(`[findRedirect] No match found`)
  }

  return pathMatch || null
}

// Function to handle redirects in getServerSideProps or API routes
export async function handleRedirects(pathname: string, baseUrl: string, search?: string) {
  try {
    const redirects = await getRedirects()
    const redirect = findRedirect(pathname, search || '', redirects)

    if (redirect) {
      let destination = redirect.destination.startsWith('http')
        ? redirect.destination
        : `${baseUrl}${redirect.destination}`

      // Transfer query params if needed
      if (redirect.transferParams && search) {
        const destUrl = new URL(destination)
        const sourceParams = new URLSearchParams(search)
        sourceParams.forEach((value, key) => {
          if (!destUrl.searchParams.has(key)) {
            destUrl.searchParams.set(key, value)
          }
        })
        destination = destUrl.toString()
      }

      return {
        redirect: {
          destination,
          permanent: redirect.permanent,
        },
      }
    }

    return null
  } catch (error) {
    console.error('Error handling redirects:', error)
    return null
  }
}
