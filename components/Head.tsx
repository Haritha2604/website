import type { Navigation_V2 } from 'lib/types'
import NextHead from 'next/head'

interface SEOProps {
  navigation: Navigation_V2
  title?: string
  description?: string
  canonicalUrl?: string
  ogImage?: string
  ogType?: string
  content?: any
  robots?: string
  schemajson?: string | string[]
  customStyle?: string
  customScript?: string
}

export default function PageHead({
  navigation,
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'article',
  content,
  robots,
  schemajson,
  customStyle,
  customScript,
}: SEOProps) {
  const schemas = Array.isArray(schemajson) ? schemajson : schemajson ? [schemajson] : []
  return (
    <NextHead>
      {/* SEO Meta Tags */}
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {robots && <meta name="robots" content={robots} />}

      {/* Open Graph / Social Tags */}
      <meta property="og:site_name" content="Zalaris" />
      <meta property="og:type" content={ogType} />
      {title && <meta property="og:title" content={title} />}
      {description && <meta property="og:description" content={description} />}
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Structured Data (JSON-LD) */}
      {/* ⬇️ Multiple JSON-LD blocks */}
      {schemas.map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}

      {/* Custom Style */}
      {customStyle && <style dangerouslySetInnerHTML={{ __html: customStyle }} />}

      {/* Custom Script */}
      {customScript && <script dangerouslySetInnerHTML={{ __html: customScript }} />}
    </NextHead>
  )
}
