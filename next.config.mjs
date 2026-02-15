/** @type {import('next').NextConfig} */
import { createClient } from '@sanity/client'

function assertValue(value, errorMessage) {
    if (!value) throw new Error(errorMessage)
    return value
}

createClient({
    projectId: assertValue(
        process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID',
    ),
    dataset: assertValue(
        process.env.NEXT_PUBLIC_SANITY_DATASET,
        'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET',
    ),
    useCdn: process.env.VERCEL_ENV !== 'preview',
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2023-12-11',
})

const stagingDomains = [
    {
        domain: 'testingzalaris.com',
        defaultLocale: 'en',
    },
    {
        domain: 'testingzalaris.de',
        defaultLocale: 'de',
    },
    {
        domain: 'testingzalaris.pl',
        defaultLocale: 'pl',
    },
]

const productionDomains = [
    {
        domain: 'zalaris.com',
        defaultLocale: 'en',
    },
    {
        domain: 'zalaris.de',
        defaultLocale: 'de',
    },
    {
        domain: 'zalaris.pl',
        defaultLocale: 'pl',
    },
]

const isStaging = process.env.VERCEL_TARGET_ENV === 'staging'
const isProduction = process.env.VERCEL_TARGET_ENV === 'production'
const domains = isStaging ? stagingDomains : isProduction ? productionDomains : undefined

const config = {
    distDir: 'dist',
    swcMinify: true,
    trailingSlash: false,
    images: {
        remotePatterns: [
            { hostname: 'cdn.sanity.io' },
            { hostname: 'source.unsplash.com' },
            { hostname: 's3-alpha-sig.figma.com/' },
            { hostname: 'mb.cision.com' },
        ],
    },
    typescript: {
        // Set this to false if you want production builds to abort if there's type errors
        ignoreBuildErrors: isProduction,
    },
    eslint: {
        /// Set this to false if you want production builds to abort if there's lint errors
        ignoreDuringBuilds: isProduction,
    },
    reactStrictMode: true,
    // Internationalization configuration
    i18n: {
        locales: ['en', 'de', 'pl'],
        defaultLocale: 'en',
        localeDetection: false,
        domains,
    },
    async headers() {
        const noIndexHeaders = [
            {
                key: 'X-Robots-Tag',
                value: 'noindex, nofollow',
            },
        ]

        const headers = []

        if (!isProduction) {
            headers.push({
                source: '/:path*',
                headers: noIndexHeaders,
            })
        }

        headers.push(
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'testingzalaris.com' }],
                headers: noIndexHeaders,
            },
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'testingzalaris.de' }],
                headers: noIndexHeaders,
            },
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'testingzalaris.pl' }],
                headers: noIndexHeaders,
            },
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'www.testingzalaris.com' }],
                headers: noIndexHeaders,
            },
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'www.testingzalaris.de' }],
                headers: noIndexHeaders,
            },
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'www.testingzalaris.pl' }],
                headers: noIndexHeaders,
            },
        )

        return headers
    },
    async redirects() {
        return [
            // CRITICAL: Redirect /de and /pl FIRST before any other redirects
            // Zalaris.com redirects
            {
                source: '/de',
                has: [{ type: 'host', value: 'zalaris.com' }],
                destination: 'https://zalaris.de/',
                permanent: true,
                locale: false, // Bypass Next.js i18n handling
            },
            {
                source: '/de/:path+',
                has: [{ type: 'host', value: 'zalaris.com' }],
                destination: 'https://zalaris.de/:path+',
                permanent: true,
                locale: false,
            },
            {
                source: '/pl',
                has: [{ type: 'host', value: 'zalaris.com' }],
                destination: 'https://zalaris.pl/',
                permanent: true,
                locale: false,
            },
            {
                source: '/pl/:path+',
                has: [{ type: 'host', value: 'zalaris.com' }],
                destination: 'https://zalaris.pl/:path+',
                permanent: true,
                locale: false,
            },
            // Testingzalaris.com redirects
            {
                source: '/de',
                has: [{ type: 'host', value: 'testingzalaris.com' }],
                destination: 'https://testingzalaris.de/',
                permanent: true,
                locale: false,
            },
            {
                source: '/de/:path+',
                has: [{ type: 'host', value: 'testingzalaris.com' }],
                destination: 'https://testingzalaris.de/:path+',
                permanent: true,
                locale: false,
            },
            {
                source: '/pl',
                has: [{ type: 'host', value: 'testingzalaris.com' }],
                destination: 'https://testingzalaris.pl/',
                permanent: true,
                locale: false,
            },
            {
                source: '/pl/:path+',
                has: [{ type: 'host', value: 'testingzalaris.com' }],
                destination: 'https://testingzalaris.pl/:path+',
                permanent: true,
                locale: false,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.ir.zalaris.com',
                    },
                ],
                destination: 'https://zalaris.com/about/investors',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'ir.zalaris.com',
                    },
                ],
                destination: 'https://zalaris.com/about/investors',
                permanent: true,
            },
            // Consulting domains redirect
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'zalaris-consulting.de',
                    },
                ],
                destination: 'https://zalaris.de/consulting',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'zalaris-consulting.org',
                    },
                ],
                destination: 'https://zalaris.com/consulting',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'zalaris-consulting.net',
                    },
                ],
                destination: 'https://zalaris.com/consulting',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'zalaris-consulting.com',
                    },
                ],
                destination: 'https://zalaris.com/consulting',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.testingzalaris.com',
                    },
                ],
                destination: 'https://testingzalaris.com/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.testingzalaris.de',
                    },
                ],
                destination: 'https://testingzalaris.de/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.testingzalaris.pl',
                    },
                ],
                destination: 'https://testingzalaris.pl/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.zalaris.com',
                    },
                ],
                destination: 'https://zalaris.com/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.zalaris.de',
                    },
                ],
                destination: 'https://zalaris.de/:path*',
                permanent: true,
            },
            {
                source: '/:path*',
                has: [
                    {
                        type: 'host',
                        value: 'www.zalaris.pl',
                    },
                ],
                destination: 'https://zalaris.pl/:path*',
                permanent: true,
            },
        ]
    },
}

export default config
