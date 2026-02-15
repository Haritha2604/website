import { DOMAIN_MAP, IS_PATH_BASED, LOCALES } from '../sitemap.xml/utils'

function escapeXml(unsafe: string) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function generateSitemapIndex(baseDomain?: string) {
  const sitemaps = LOCALES.map((locale) => {
    let sitemapUrl: string

    if (IS_PATH_BASED && baseDomain) {
      // Path-based: use locale prefix in URL
      const localePrefix = locale === 'en' ? '' : `/${locale}`
      sitemapUrl = `https://${baseDomain}${localePrefix}/sitemap.xml`
    } else {
      // Domain-based: use locale-specific domain
      const domain = DOMAIN_MAP![locale as keyof typeof DOMAIN_MAP]
      sitemapUrl = `https://${domain}/sitemap.xml`
    }

    return `
  <sitemap>
    <loc>${escapeXml(sitemapUrl)}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`
  }).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${sitemaps}
</sitemapindex>`
}

export async function GET(request: Request) {
  try {
    let baseDomain: string | undefined

    // For path-based routing, detect the base domain from the request
    if (IS_PATH_BASED) {
      const url = new URL(request.url)
      baseDomain = url.hostname.replace(/^www\./, '')
    }

    const sitemapIndex = generateSitemapIndex(baseDomain)

    return new Response(sitemapIndex, {
      headers: {
        'Content-Type': 'application/xml',
      },
    })
  } catch (error) {
    console.error('Sitemap index generation failed:', error)
    return new Response('Sitemap index generation failed. Check the server logs for details.', {
      status: 500,
      headers: {
        'Content-Type': 'text/plain',
      },
    })
  }
}
