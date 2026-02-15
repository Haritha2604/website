import type { Release } from 'lib/CisionTypes'
import { getClient, getNewsFromCision, getNewsFromCisionGerman } from 'lib/sanity.client'

import { DOMAIN_MAP, IS_PATH_BASED, LOCALES } from './utils'
// Sitemap uses the incoming request URL to detect locale. This route intentionally
// opts into dynamic server rendering so it won't be prerendered statically
// during `next build` which would fail when using `request.url`.
export const dynamic = 'force-dynamic'
// Domain-based routing for production/development, path-based for staging

const staticRouteExcludes: Record<string, string[]> = {
  en: [],
  de: [],
  pl: [],
}

function escapeXml(unsafe: string) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function slugify(input: string) {
  return (input || '')
    .toLowerCase()
    .normalize('NFKD') // split accented chars
    .replace(/[\u0300-\u036f]/g, '') // remove diacritics
    .replace(/[^a-z0-9]+/g, '-') // non-word → hyphen
    .replace(/^-+|-+$/g, '') // trim hyphens
}

function joinRoute(...parts: (string | undefined)[]) {
  return (
    '/' +
    parts
      .filter(Boolean)
      .map((s) => s!.replace(/^\/|\/$/g, ''))
      .join('/')
  )
}

function isIndexable(doc: { seo?: { robots?: string } }) {
  const robots = doc?.seo?.robots?.toLowerCase?.()
  return !robots?.startsWith('noindex')
}

async function getCisionNewsRoutes(locale: string): Promise<string[]> {
  // Choose feed by locale (matches your /pages/news logic)
  const feed = locale === 'de' ? await getNewsFromCisionGerman() : await getNewsFromCision()

  const releases = feed?.Releases || []
  if (!releases.length) return []

  return releases
    .filter((r: Release) => r?.EncryptedId && r?.Title)
    .map(
      (r: Release) =>
        `${joinRoute('news', slugify(r.Title))}?id=${encodeURIComponent(r.EncryptedId)}`,
    )
}

async function getSanityRoutes(locale: string) {
  const client = getClient()
  const routes: string[] = []

  // Helper function to fetch slugs and construct routes
  const fetchSlugs = async (
    type: string,
    query: string,
    transform?: (item: any) => string | string[],
  ) => {
    try {
      const data: any[] = await client.fetch(query)
      data.forEach((item) => {
        if (!isIndexable(item)) {
          return
        }
        const route = transform ? transform(item) : item.slug?.current
        if (route) {
          if (Array.isArray(route)) {
            routes.push(...route)
          } else {
            routes.push(route)
          }
        }
      })
    } catch (error) {
      console.error(`Error fetching slugs for type ${type}:`, error)
    }
  }

  // Fetch product categories
  await fetchSlugs(
    'productCategoryV2',
    `*[_type == "productCategoryV2" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute(item.slug),
  )
  await fetchSlugs(
    'productGroupV2',
    `*[_type == "productGroupV2" && language == "${locale}" && defined(slug.current) && defined(ProductCategory[0]->slug.current)]{ "slug": slug.current, "categorySlug": ProductCategory[0]->slug.current, "seo": seo }`,
    (item) => joinRoute(item.categorySlug, item.slug),
  )

  // Fetch products
  await fetchSlugs(
    'productV2',
    `*[_type == "productV2" && language == "${locale}" && defined(slug.current) && defined(productGroup[0]->slug.current) && defined(ProductCategory[0]->slug.current)]{ "slug": slug.current, "categorySlug": ProductCategory[0]->slug.current, "groupSlug": productGroup[0]->slug.current, "seo": seo }`,
    (item) => joinRoute(item.categorySlug, item.groupSlug, item.slug),
  )

  // Fetch blogs
  await fetchSlugs(
    'blog',
    `*[_type == "blog" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo, blogCategorySilo }`,
    (item) => {
      const silo = item.blogCategorySilo || 'branding'
      const paths: string[] = []
      if (silo === 'consulting' || silo === 'branding') {
        paths.push(joinRoute('consulting', 'resources', 'blog', item.slug))
      }
      if (silo === 'managed-services' || silo === 'branding') {
        paths.push(joinRoute('managed-services', 'resources', 'blog', item.slug))
      }
      return paths
    },
  )
  // Fetch events and webinars
  await fetchSlugs(
    'eventsWebinar',
    `*[_type == "webinar" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => {
      return joinRoute('consulting', 'resources', 'events-webinars', item.slug)
    },
  )
  await fetchSlugs(
    'eventsWebinar',
    `*[_type == "webinar" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => {
      return joinRoute('managed-services', 'resources', 'events-webinars', item.slug)
    },
  )

  // Fetch resource library
  await fetchSlugs(
    'resourceLibrary',
    `*[_type == "resource" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute('consulting', 'resources', 'resource-library', item.slug),
  )
  await fetchSlugs(
    'resourceLibrary',
    `*[_type == "resource" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute('managed-services', 'resources', 'resource-library', item.slug),
  )

  // news
  await fetchSlugs(
    'news',
    `*[_type == "news" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute(item.slug),
  )

  // Fetch dynamic pages
  await fetchSlugs(
    'dynamicPage',
    `*[_type == "dynamicPage" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute(item.slug),
  )

  // Fetch glossary terms (adds letter and term routes)
  await fetchSlugs(
    'glossary',
    `*[_type == "glossary" && language == "${locale}" && defined(slug.current) && defined(letterGroup)]{ "slug": slug.current, "letterGroup": letterGroup, "seo": seo }`,
    (item) => [
      joinRoute('glossary', item.letterGroup),
      joinRoute('glossary', item.letterGroup, item.slug),
    ],
  )

  // Fetch customer stories
  await fetchSlugs(
    'client',
    `*[_type == "client" && language == "${locale}" && hasStory == true && defined(name)]{ 
            "name": name,
            "consultingSlug": consultingSlug,
            "managedServicesSlug": managedServicesSlug,
            "consultingResourcesSlug": consultingResourcesSlug,
            "managedServicesResourcesSlug": managedServicesResourcesSlug,
            "seo": seo
        }`,
    (item) => [
      // Consulting customer stories
      item.consultingSlug?.current ||
        joinRoute(
          'consulting',
          'customers',
          'customer-stories',
          item.name?.toLowerCase().replace(/ /g, '-'),
        ),

      // Managed services customer stories
      item.managedServicesSlug?.current ||
        joinRoute(
          'managed-services',
          'customers',
          'customer-stories',
          item.name?.toLowerCase().replace(/ /g, '-'),
        ),
    ],
  )

  // Fetch industry pages (who-we-serve)
  await fetchSlugs(
    'industryPage',
    `*[_type == "industryPage" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute(item.slug),
  )

  // Fetch sustainability modules
  await fetchSlugs(
    'sustainabilityModule',
    `*[_type == "sustainabilityModule" && language == "${locale}" && defined(slug.current)]{ "slug": slug.current, "seo": seo }`,
    (item) => joinRoute(item.slug),
  )

  // Static routes that don't have corresponding Sanity documents
  const staticRoutes = [
    '/',
    '/managed-services',
    '/get-in-touch',
    '/consulting',
    '/thank-you',
    '/thank-you-for-your-feedback',
    '/your-opinion-is-important-to-us',
    '/legal-notice',
    '/sponsorships',
    '/alliances-partners',
    '/consulting/resources/blog',
    '/consulting/resources/events-webinars',
    '/consulting/resources/resource-library',
    '/consulting/resources/customer-stories',
    '/consulting/customers/our-customers',
    '/consulting/customers/customer-stories',
    '/managed-services/resources/blog',
    '/managed-services/resources/events-webinars',
    '/managed-services/resources/resource-library',
    '/managed-services/resources/customer-stories',
    '/managed-services/customers/our-customers',
    '/managed-services/customers/customer-stories',
    '/who-we-serve',
    '/about/sustainability',
    '/about/company-overview',
    '/about/distribution-products',
    '/about/investors',
    '/glossary',
  ]

  const filteredStatic = staticRoutes
    .map((route) => joinRoute(route))
    .filter((route) => !(staticRouteExcludes[locale] || []).includes(route))

  const orderedRoutes = [...filteredStatic, ...routes]
  const seen = new Set<string>()
  return orderedRoutes.filter((route) => {
    if (seen.has(route)) return false
    seen.add(route)
    return true
  })
}

function generateSiteMap(routes: string[], locale: string, baseDomain?: string) {
  let baseUrl: string
  let routePrefix = ''

  if (IS_PATH_BASED && baseDomain) {
    // Path-based routing: use single domain with locale prefix
    baseUrl = `https://${baseDomain}`
    // Add locale prefix for non-default locales
    if (locale !== 'en') {
      routePrefix = `/${locale}`
    }
  } else {
    // Domain-based routing: each locale has its own domain
    const domain = DOMAIN_MAP![locale as keyof typeof DOMAIN_MAP]
    baseUrl = `https://${domain}`
  }

  const urls = routes
    .map(
      (route) => `
  <url>
    <loc>${escapeXml(`${baseUrl}${routePrefix}${route}`)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`,
    )
    .join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls}
</urlset>`
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const hostname = url.hostname.replace(/^www\./, '') // Remove www prefix
    const pathname = url.pathname

    let locale = 'en' // default

    if (IS_PATH_BASED) {
      // Path-based routing: detect locale from path
      const langMatch = pathname.match(/^\/(de|pl)(\/|$)/)
      if (langMatch) {
        locale = langMatch[1]
      }
      // Also check query parameter as fallback
      const localeParam = url.searchParams.get('locale')
      if (localeParam && LOCALES.includes(localeParam)) {
        locale = localeParam
      }
    } else {
      // Domain-based routing: detect locale from domain
      for (const [loc, domain] of Object.entries(DOMAIN_MAP!)) {
        if (hostname === domain) {
          locale = loc
          break
        }
      }
    }

    // Validate locale
    if (!LOCALES.includes(locale)) {
      return new Response('Invalid locale', { status: 400 })
    }

    const dynamicRoutes = await getSanityRoutes(locale)
    let cisionRoutes: string[] = []
    try {
      cisionRoutes = await getCisionNewsRoutes(locale)
    } catch (e) {
      console.warn('Cision routes skipped:', e)
    }
    const allRoutes = [...dynamicRoutes, ...cisionRoutes]
    const baseDomain = IS_PATH_BASED ? hostname : undefined
    const sitemap = generateSiteMap(allRoutes, locale, baseDomain)

    return new Response(sitemap, {
      headers: {
        'Content-Type': 'application/xml',
      },
    })
  } catch (error) {
    console.error('Sitemap generation failed:', error)
    return new Response('Sitemap generation failed. Check the server logs for details.', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain',
      },
    })
  }
}
