import { findRedirect, getRedirects } from 'lib/redirects'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// In-memory cache for redirects
let redirectsCache: any[] | null = null
let lastCacheTime = 0
const CACHE_DURATION = 60 * 60 * 1000 // 1 hour - can be forced by rebuilt

export async function middleware(request: NextRequest) {
  const { pathname, hostname, search } = request.nextUrl
  const normalizedHost = hostname.replace(/^www\./, '')
  const langMatch = pathname.match(/^\/(de|pl)(\/|$)/)

  // Skip static/API/studio/assets early
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/static') ||
    pathname.startsWith('/studio') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/sitemap-index.xml' ||
    pathname.includes('.') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.ico')
  ) {
    return NextResponse.next()
  }

  if (hostname === 'www.ir.zalaris.com' || hostname === 'ir.zalaris.com') {
    return NextResponse.redirect('https://zalaris.com/about/investors', 308)
  }
  // Redirect language paths on zalaris.com to their country domains
  // Skip this redirect for staging (uses path-based routing)
  if (langMatch && (normalizedHost === 'zalaris.com' || normalizedHost === 'testingzalaris.com')) {
    const lang = langMatch[1]
    const languageHostMap: Record<string, string> =
      normalizedHost === 'zalaris.com'
        ? {
            de: 'zalaris.de',
            pl: 'zalaris.pl',
          }
        : {
            de: 'testingzalaris.de',
            pl: 'testingzalaris.pl',
          }
    const target = new URL(request.url)
    target.hostname = languageHostMap[lang]
    target.protocol = 'https:'
    target.port = ''
    target.pathname = pathname.replace(new RegExp(`^/${lang}`), '') || '/'
    return NextResponse.redirect(target.toString(), 308)
  }

  // Handle www redirects
  if (hostname.startsWith('www.')) {
    const bareHost = hostname.replace(/^www\./, '')
    const target = request.nextUrl.clone()
    target.hostname = bareHost
    return NextResponse.redirect(target, 308)
  }

  try {
    // Cache-aware fetch of redirects
    const now = Date.now()
    if (!redirectsCache || now - lastCacheTime > CACHE_DURATION) {
      redirectsCache = await getRedirects()
      lastCacheTime = now
      console.log(`[Middleware] Loaded ${redirectsCache.length} redirects from Sanity`)
    }

    // Debug logging
    // console.log(`[Middleware] Checking redirect for: ${pathname}${search}`)

    // Lookup static redirect from Sanity
    const redirect = findRedirect(pathname, search, redirectsCache)

    if (redirect) {
      // console.log(`[Middleware] Found redirect:`, redirect)
      let destination = redirect.destination

      // Handle relative destinations
      if (!destination.startsWith('http')) {
        destination = `${request.nextUrl.origin}${destination}`
      }

      // If destination already has query params, preserve them
      // If source had query params that should be transferred, handle that
      const destinationUrl = new URL(destination)

      // Transfer query params from source to destination if destination doesn't have them
      if (redirect.transferParams && search) {
        const sourceParams = new URLSearchParams(search)
        sourceParams.forEach((value, key) => {
          if (!destinationUrl.searchParams.has(key)) {
            destinationUrl.searchParams.set(key, value)
          }
        })
      }

      // console.log(`[Middleware] Redirecting to: ${destinationUrl.toString()}`)
      return NextResponse.redirect(destinationUrl.toString(), redirect.permanent ? 301 : 302)
    } else {
      // console.log(`[Middleware] No redirect found for: ${pathname}${search}`)
    }

    return NextResponse.next()
  } catch (error) {
    console.error('Middleware redirect error:', error)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|studio|favicon.ico|robots.txt|sitemap.xml|sitemap-index.xml|.*\\.).*)',
  ],
}
