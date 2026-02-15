import { urlForImage } from 'lib/sanity.image'
import type { Seo } from 'lib/types'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { NextSeo } from 'next-seo'

interface SeoProps {
  seo?: Seo
  defaultTitle?: string
}

const Seo = ({ seo, defaultTitle = '' }: SeoProps) => {
  const { locale } = useRouter() || ({} as any)
  const {
    title,
    description,
    image,
    canonicalUrl,
    robots,
    schemajson,
    customStyle,
    customScript,
    alternateLocales,
  } = seo || {}

  const seoImageUrl = image?.asset ? urlForImage(image).url() : null

  // Only use alternates provided by editor
  const altLinksFromEditor = Array.isArray(alternateLocales)
    ? alternateLocales
        .filter((a: any) => a && a.href && a.hrefLang)
        .map((a: any) => ({
          rel: 'alternate' as const,
          hrefLang: a.hrefLang,
          href: a.href,
        }))
    : []
  const altLinks = altLinksFromEditor
  const schemaArray: string[] = Array.isArray(schemajson)
    ? schemajson
    : schemajson
      ? [schemajson]
      : []

  // Build canonical with domain from locale when editor provides relative path
  const isAbsolute = typeof canonicalUrl === 'string' && /^https?:\/\//i.test(canonicalUrl)
  const relativePath =
    typeof canonicalUrl === 'string' && !isAbsolute
      ? canonicalUrl.startsWith('/')
        ? canonicalUrl
        : `/${canonicalUrl}`
      : undefined
  const originEn = process.env.NEXT_PUBLIC_BASE_URL || ''
  const originDe = process.env.NEXT_PUBLIC_BASE_URL_DE || originEn
  const originPl = process.env.NEXT_PUBLIC_BASE_URL_PL || originEn
  const baseForLocale = locale === 'de' ? originDe : locale === 'pl' ? originPl : originEn
  const canonicalFull = isAbsolute
    ? (canonicalUrl as string)
    : relativePath
      ? `${baseForLocale.replace(/\/$/, '')}${relativePath}`
      : undefined

  const robotsValue = typeof robots === 'string' ? robots.toLowerCase().trim() : ''
  const noindex = robotsValue.includes('noindex')
  const nofollow = robotsValue.includes('nofollow')

  return (
    <>
      <NextSeo
        title={title || defaultTitle}
        description={description || ''}
        canonical={canonicalFull}
        additionalLinkTags={altLinks.length ? altLinks : undefined}
        noindex={noindex}
        nofollow={nofollow}
        openGraph={{
          title: title || defaultTitle,
          description: description || '',
          images: [
            {
              url: seoImageUrl || '',
              alt: typeof image?.alt === 'string' ? image.alt : defaultTitle,
            },
          ],
        }}
      />

      <Head>
        {/* 儶貗,? render multiple JSON-LD blocks */}
        {schemaArray.map((item, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: sanitizeJsonLd(item),
            }}
          />
        ))}

        {/* Custom CSS */}
        {customStyle && <style dangerouslySetInnerHTML={{ __html: customStyle }} />}

        {/* Custom Script */}
        {customScript && <script dangerouslySetInnerHTML={{ __html: customScript }} />}
      </Head>
    </>
  )
}

export default Seo

/**
 * Tries to sanitize JSON to avoid invalid script injection or formatting issues.
 * Falls back to empty JSON if parsing fails.
 */
function sanitizeJsonLd(json: string): string {
  try {
    const parsed = JSON.parse(json)
    return JSON.stringify(parsed)
  } catch (err) {
    console.warn('Invalid JSON-LD:', err)
    return '{}'
  }
}
