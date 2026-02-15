// This plugin is responsible for adding a "Preview" tab to the document pane
// You can add any React component to `S.view.component` and it will be rendered in the pane
// and have access to content in the form in real-time.
// It's part of the Studio's "Structure Builder API" and is documented here:
// https://www.sanity.io/docs/structure-builder-reference

import { DRAFT_MODE_ROUTE } from 'lib/sanity.api'
import { Iframe, IframeOptions } from 'sanity-plugin-iframe-pane'
import { DefaultDocumentNodeResolver } from 'sanity/structure'

const iframeOptions = {
  url: {
    origin: 'same-origin',
    preview: (document) => {
      if (!document) {
        return new Error('Missing document')
      }
      switch (document._type) {
        case 'news':
          return (document as any)?.slug?.current
            ? `/news/${(document as any).slug.current}`
            : new Error('Missing slug')
        case 'page':
          return (document as any)?.slug?.current
            ? `/pages/${(document as any).slug.current}`
            : new Error('Missing slug')
        case 'landingPage':
          return `/`
        case 'companyOverview':
          return `/about/company-overview`
        case 'investors':
          return `/about/investors`
        case 'whyInvestInZalaris':
          return `/about/investors/why-invest-in-zalaris`
        case 'irContact':
          return `/about/investors/ir-contact`
        case 'distributionProducts':
          return `/about/distribution-products`
        case 'sustainability':
          return `/about/sustainability`
        case 'sustainabilityModule': {
          const slug = (document as any)?.slug?.current
          if (!slug) return new Error('Missing slug')
          return slug.startsWith('/') ? slug : `/${slug}`
        }
        case 'blog':
          return (document as any)?.slug?.current
            ? `/consulting/resources/blog/${(document as any).slug.current}`
            : new Error('Missing slug')
        case 'resource':
          return (document as any)?.slug?.current
            ? `/consulting/resources/resource-library/${(document as any).slug.current}`
            : new Error('Missing slug')
        case 'whoWeServe':
          return `/who-we-serve`
        case 'industryPage':
          return (document as any)?.slug?.current
            ? `/${(document as any).slug.current}`
            : new Error('Missing slug')
        case 'corporateGovernance':
          return `/about/investors/corporate-governance/investor-relation-policy`
        default:
          return new Error(`Unknown document type: ${document?._type}`)
      }
    },
    draftMode: DRAFT_MODE_ROUTE,
  },
  reload: { button: true },
} satisfies IframeOptions

export const previewDocumentNode = (): DefaultDocumentNodeResolver => {
  return (S, { schemaType }) => {
    // console.log('previewDocumentNode called for schemaType:', schemaType) // Debugging log

    // Always return a preview for all document types
    return S.document().views([
      S.view.form(),
      S.view.component(Iframe).options(iframeOptions).title('Preview'),
    ])
  }
}
