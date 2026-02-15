import convertToSnakeCase from 'utils/convertToSnakeCase'

const pageUrls = {
  //Global Menu
  locations: '/offices',
  corporate_sponsorships: '/sponsorships',
  alliance_partners: '/alliances-partners',
  news: '/news',

  //Corporate Menu
  company_overview: '/about/company-overview',
  distribution_products: '/about/distribution-products',
  sustainability: '/about/sustainability',
  investors: '/about/investors',
  'why-invest-in-zalaris': '/about/investors/why-invest-in-zalaris',
  'company-announcement': '/about/investors/company-announcements',
  productCategory: '/products',
  shareholder_center: '/about/investors/shareholder-center',
  share_information: '/about/investors/share-information',
  //managed_services
  people_hub: '/managed_services/people_hub',
  'hr_&_payroll_services': '/managed_services/hr_&_payroll_services',
  'hr_&_payroll_solutions': '/managed_services/hr_&_payroll_solutions',
  outsourcing_product_overview: '/managed_services/product_overview',
  outsourcing_insights: '/managed_services/insights',
  article: '/managed_services/insights/articles',
  webinar: '/managed_services/insights/webinars',
  customerStories: '/managed_services/insights/customer_stories',
  pastWebinar: '/insights/webinars/past_webinars',
  outsourcing_productCategory: '/managed_services',

  //Consulting
  'sap_products_&_services': '/consulting/sap_products_&_services',
  consulting_product_overview: '/consulting/product_overview',
  consulting_insights: '/consulting/insights',
  corporateGovernance: '/about/investors/corporate-governance',
  our_policies: '/about/our-policies',
  sustainabilityModule: '/about/sustainability',
  consulting_productCategory: '/consulting',
}

interface CisionParams {
  title: string
  encryptedId: string
}

type BuildSlugParams =
  | {
      page: 'company-announcement' | 'newsDetail'
      params: CisionParams
    }
  | {
      page:
        | 'pastWebinar'
        | 'outsourcing_insights'
        | 'financial_calendar'
        | 'outsourcing_product_overview'
        | 'consulting_product_overview'
        | 'locations'
        | 'corporate_sponsorships'
        | 'alliance_partners'
        | 'company_overview'
        | 'news'
        | 'distribution_products'
        | 'sustainability'
        | 'investors'
        | 'shareholder_center_subpage'
        | 'people_hub'
        | 'hr_&_payroll_services'
        | 'hr_&_payroll_solutions'
        | 'sap_products_&_services'
        | 'consulting_insights'
        | 'why-invest-in-zalaris'
    }
  | {
      page:
        | 'our_policies'
        | 'sustainabilityModule'
        | 'corporateGovernance'
        | 'customerStories'
        | 'productCategory'
        | 'consulting_insights'
        | 'outsourcing_insights'
        | 'shareholder_center'
        | 'article'
        | 'share_information'
        | 'shareholder_center'
        | 'investors'
        | 'productCategoryV2'
        | 'locations'

      params: { slug: string }
    }

function hasParams<T>(params: unknown): params is { params: T } {
  return typeof params === 'object' && params !== null && 'params' in params
}

export default function buildSlug(buildParams: BuildSlugParams): string {
  const { page } = buildParams
  switch (page) {
    case 'productCategory':
      if (hasParams<{ slug: string }>(buildParams)) {
        if (
          buildParams.params.slug.toLowerCase() === 'hr & payroll solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr & payroll solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr_&_payroll_solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr_&_payroll_services' ||
          buildParams.params.slug.toLowerCase() === 'people_hub' ||
          buildParams.params.slug.toLowerCase() === 'people hub'
        ) {
          return `outsourcing/${convertToSnakeCase(buildParams.params.slug)}`
        } else if (
          buildParams.params.slug === 'SAP Products & Services' ||
          buildParams.params.slug === 'sap_products_&_services' ||
          buildParams.params.slug === 'sap_partner' ||
          buildParams.params.slug === 'trial'
        ) {
          return `sap_consulting/${convertToSnakeCase(buildParams.params.slug)}`
        }
      }

    case 'productCategoryV2':
      if (hasParams<{ slug: string }>(buildParams)) {
        if (
          buildParams.params.slug.toLowerCase() === 'hr & payroll solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr & payroll solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr_&_payroll_solutions' ||
          buildParams.params.slug.toLowerCase() === 'hr_&_payroll_services' ||
          buildParams.params.slug.toLowerCase() === 'people_hub' ||
          buildParams.params.slug.toLowerCase() === 'people hub' ||
          buildParams.params.slug.toLowerCase() === 'trial'
        ) {
          return `managed_services/${convertToSnakeCase(buildParams.params.slug)}`
        } else if (
          buildParams.params.slug === 'SAP Products & Services' ||
          buildParams.params.slug === 'sap_products_&_services' ||
          buildParams.params.slug === 'sap_partner' ||
          buildParams.params.slug === 'sap_hcm_services' ||
          buildParams.params.slug === 'sap_hcm_services' ||
          buildParams.params.slug === 'trial'
        ) {
          return `consulting/${convertToSnakeCase(buildParams.params.slug)}`
        }
      }
    case 'company-announcement':
    case 'newsDetail':
      if (hasParams<CisionParams>(buildParams)) {
        const { title, encryptedId } = buildParams.params
        const basePath =
          page === 'company-announcement' ? pageUrls['company-announcement'] : pageUrls.news
        return `${basePath}/${convertToSnakeCase(title)}?id=${encryptedId}`
      }
      throw new Error(`Missing params for ${page} page`)
    case 'outsourcing_insights':
    case 'consulting_insights':
    case 'investors':
    case 'locations':
      if (hasParams<{ slug: string }>(buildParams)) {
        return `${pageUrls[page]}/${convertToSnakeCase(buildParams.params.slug)}`
      } else {
        return pageUrls[page]
      }
    case 'our_policies':
    case 'corporateGovernance':
    case 'sustainabilityModule':
    case 'shareholder_center':
    case 'share_information':
    case 'customerStories':
      if (hasParams<{ slug: string }>(buildParams)) {
        return `${pageUrls[page]}/${convertToSnakeCase(buildParams.params.slug)}`
      }
      throw new Error(`Missing params for ${page} page`)

    case 'pastWebinar':
    case 'outsourcing_product_overview':
    case 'consulting_product_overview':
    case 'locations':
    case 'corporate_sponsorships':
    case 'alliance_partners':
    case 'company_overview':
    case 'news':
    case 'distribution_products':
    case 'sustainability':
    case 'investors':
    case 'people_hub':
    case 'hr_&_payroll_services':
    case 'hr_&_payroll_solutions':
    case 'sap_products_&_services':
    case 'why-invest-in-zalaris':
      return pageUrls[page]

    case 'financial_calendar':
      return '/about/investors/financial-calendar'

    default:
      throw new Error(`Unsupported page type: ${page}`)
  }
}
