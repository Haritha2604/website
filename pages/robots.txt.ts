import type { GetServerSideProps } from 'next'

const PROD_ROBOTS = `User-agent: *
Disallow: /studio/
Disallow: /api/
Disallow: /admin/
Disallow: /private/
Disallow: /__mocks__/
Disallow: /__tests__/
Disallow: /draft/
Disallow: /preview/
Disallow: /test/
Disallow: /thank-you
Disallow: /404
Disallow: /500

Allow: /

Sitemap: https://www.zalaris.com/sitemap.xml
Sitemap: https://www.zalaris.de/sitemap.xml
Sitemap: https://www.zalaris.pl/sitemap.xml
`

const STAGING_ROBOTS = `User-agent: *
Disallow: /
`

function isStagingHost(hostname: string) {
    return /(^|\\.)testingzalaris\\.(com|de|pl)$/.test(hostname)
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
    const host = (req.headers.host || '').split(':')[0].toLowerCase()
    const isProductionEnv = process.env.VERCEL_ENV === 'production'
    const robots =
        isProductionEnv && !isStagingHost(host) ? PROD_ROBOTS : STAGING_ROBOTS

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.write(robots)
    res.end()

    return { props: {} as never }
}

export default function RobotsTxt() {
    return null
}
