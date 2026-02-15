import { locate } from './locate'

const LOCALES = ['de', 'pl', 'en'] as const
function localizedRoutes(route: string | string[]): string[] {
  const bases = Array.isArray(route) ? route : [route]
  const out: string[] = []
  for (const base of bases) {
    out.push(base)
    for (const loc of LOCALES) {
      // Add locale-prefixed with original base
      out.push(`/${loc}${base}`)
      // Special-case: when base is '/', also add '/de' '/pl' '/en' without trailing slash
      if (base === '/') out.push(`/${loc}`)
    }
  }
  return out
}
function getLocaleFromPath(path: string): string {
  const m = path.match(/^\/(de|pl|en)(\/|$)/)
  return m ? m[1] : 'en'
}

export const presentationResolve = {
  // Make documents discoverable in Presentation search
  mainDocuments: [
    {
      route: localizedRoutes('/'),
      filter: '_type == "landingPage" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting'),
      filter: '_type == "landingPage" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services'),
      filter: '_type == "landingPage" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/about/company-overview'),
      filter: '_type == "companyOverview" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/about/distribution-products'),
      filter: '_type == "distributionProducts" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },

    // Investors and subsections
    { route: localizedRoutes('/about/investors'), type: 'investors' },
    {
      route: localizedRoutes('/about/investors/company-announcements'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/ir-contact'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/shareholder-center/general-meetings'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/shareholder-center/dividends'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/shareholder-center/analyst-coverage'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/shareholder-center/share-registrar-and-advisors'),
      type: 'investors',
    },
    {
      route: localizedRoutes('/about/investors/why-invest-in-zalaris'),
      type: 'whyInvestInZalaris',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/investor-relation-policy'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/corporate-governance-policy'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/nomination-committee'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes(
        '/about/investors/corporate-governance/articles-and-associations-for-zalaris-asa',
      ),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/whistleblowing-channel'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/board-of-directors'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/management-team'),
      type: 'corporateGovernance',
    },
    {
      route: localizedRoutes('/about/investors/reports-presentations'),
      type: 'reportPresentation',
    },
    {
      route: localizedRoutes('/about/investors/download-files'),
      type: 'reportPresentation',
    },
    {
      route: localizedRoutes('/about/investors/financial-calendar'),
      type: 'reportPresentation',
    },

    {
      route: localizedRoutes('/about/investors/share-information/debt-financing'),
      type: 'debtFinancing',
    },

    // Sustainability
    {
      route: localizedRoutes('/about/sustainability'),
      filter: '_type == "sustainability" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },

    // Alliances & partners, news, contact
    {
      route: localizedRoutes('/alliances-partners'),
      filter: '_type == "alliancesPartners" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/news'),
      filter: '_type == "cisionNews" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/get-in-touch'),
      filter: '_type == "getInTouch" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/newsletter'),
      filter: '_type == "newsletter" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/thank-you-for-your-feedback'),
      filter: '_type == "thankYouforfeedback" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/thank-you'),
      filter: '_type == "thankYou" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/legal-notice'),
      filter: '_type == "legalnotice" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes([
        '/about/our-policies/privacy-policy',
        '/about/our-policies/information-security-policy',
        '/about/our-policies/quality-policy',
        '/about/our-policies/code-of-conduct',
        '/about/our-policies/the-norwegian-transparency-act',
      ]),
      filter: '_type == "policies" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/your-opinion-is-important-to-us'),
      filter: '_type == "youropinionisimportant" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },

    // Who we serve
    {
      route: localizedRoutes('/who-we-serve'),
      filter: '_type == "whoWeServe" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },

    // Insights hubs (Customers & Resources)
    {
      route: localizedRoutes('/consulting/resources/blog'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/blog'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/resources/resource-library'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/resource-library'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/resources/events-webinars'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/resources/events-webinars/past-webinars'),
      filter: '_type == "pastWebinars" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/resources/events-webinars/past-events'),
      filter: '_type == "pastEvents" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/events-webinars'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/events-webinars/past-webinars'),
      filter: '_type == "pastWebinars" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/events-webinars/past-events'),
      filter: '_type == "pastEvents" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/customers/customer-stories'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/customers/customer-stories'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/resources/customer-stories'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/resources/customer-stories'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/consulting/customers/our-customers'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/managed-services/customers/our-customers'),
      filter: '_type == "insights" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },

    // Sponsorships
    {
      route: localizedRoutes('/sponsorships'),
      filter: '_type == "sponsorship" && coalesce(__i18n_lang, language) == $locale',
      params: (ctx: any) => ({ locale: getLocaleFromPath(ctx.path) }),
    },
    {
      route: localizedRoutes('/sponsorships'),
      type: 'sponsor',
    },

    // Dynamic document routes
    {
      route: localizedRoutes('/offices/:slug'),
      resolve: (ctx: any) => ({
        filter: '_type == "location" && defined(slug.current) && slug.current == $full',
        params: { full: `offices/${ctx.params.slug}` },
      }),
    },
    // Customer stories (consulting)
    {
      route: localizedRoutes('/consulting/customers/customer-stories/:client_name'),
      resolve: (ctx: any) => ({
        filter:
          '_type == "client" && defined(consultingSlug.current) && consultingSlug.current == $full && coalesce(__i18n_lang, language) == $locale',
        params: {
          full: `/consulting/customers/customer-stories/${ctx.params.client_name}`,
          locale: getLocaleFromPath(ctx.path),
        },
      }),
    },
    // Customer stories (managed-services)
    {
      route: localizedRoutes('/managed-services/customers/customer-stories/:client_name'),
      resolve: (ctx: any) => ({
        filter:
          '_type == "client" && defined(managedServicesSlug.current) && managedServicesSlug.current == $full && coalesce(__i18n_lang, language) == $locale',
        params: {
          full: `/managed-services/customers/customer-stories/${ctx.params.client_name}`,
          locale: getLocaleFromPath(ctx.path),
        },
      }),
    },
    {
      route: localizedRoutes([
        '/consulting/resources/blog/:slug',
        '/managed-services/resources/blog/:slug',
      ]),
      filter: '_type == "blog" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    {
      route: localizedRoutes([
        '/consulting/resources/resource-library/:slug',
        '/managed-services/resources/resource-library/:slug',
      ]),
      filter: '_type == "resource" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    {
      route: localizedRoutes([
        '/consulting/resources/events-webinars/:slug',
        '/managed-services/resources/events-webinars/:slug',
      ]),
      filter: '_type == "webinar" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    // Product Category
    {
      route: localizedRoutes(['/consulting/:category', '/managed-services/:category']),
      resolve: (ctx: any) => {
        const normalized = ctx.path.replace(/^\/(de|pl|en)\//, '/')
        const isConsulting = normalized.startsWith('/consulting/')
        const section = isConsulting ? 'consulting' : 'managed-services'
        return {
          filter:
            '_type == "productCategoryV2" && defined(slug.current) && slug.current == $full && coalesce(__i18n_lang, language) == $locale',
          params: {
            full: `${section}/${ctx.params.category}`,
            locale: getLocaleFromPath(ctx.path),
          },
        }
      },
    },
    // Product Group
    {
      route: localizedRoutes([
        '/consulting/:category/:group',
        '/managed-services/:category/:group',
      ]),
      resolve: (ctx: any) => {
        const normalized = ctx.path.replace(/^\/(de|pl|en)\//, '/')
        const isConsulting = normalized.startsWith('/consulting/')
        const section = isConsulting ? 'consulting' : 'managed-services'
        return {
          filter:
            '_type == "productGroupV2" && defined(slug.current) && slug.current == $group && ProductCategory[0]->slug.current == $catFull && coalesce(__i18n_lang, language) == $locale',
          params: {
            group: ctx.params.group,
            catFull: `${section}/${ctx.params.category}`,
            locale: getLocaleFromPath(ctx.path),
          },
        }
      },
    },
    // Product
    {
      route: localizedRoutes([
        '/consulting/:category/:group/:product',
        '/managed-services/:category/:group/:product',
      ]),
      resolve: (ctx: any) => {
        const normalized = ctx.path.replace(/^\/(de|pl|en)\//, '/')
        const isConsulting = normalized.startsWith('/consulting/')
        const section = isConsulting ? 'consulting' : 'managed-services'
        return {
          filter:
            '_type == "productV2" && defined(slug.current) && slug.current == $product && productGroup[0]->slug.current == $group && ProductCategory[0]->slug.current == $catFull && coalesce(__i18n_lang, language) == $locale',
          params: {
            product: ctx.params.product,
            group: ctx.params.group,
            catFull: `${section}/${ctx.params.category}`,
            locale: getLocaleFromPath(ctx.path),
          },
        }
      },
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/board-of-directors/:slug'),
      filter: '_type == "person" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    {
      route: localizedRoutes('/about/investors/corporate-governance/management-team/:slug'),
      filter: '_type == "person" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    {
      route: localizedRoutes('/about/investors/share-information/:slug'),
      filter: '_type == "boardManagementShare" && defined(slug.current) && slug.current == $slug',
      params: (ctx: any) => ({ slug: ctx.params.slug }),
    },
    {
      route: localizedRoutes('/about/sustainability/:slug'),
      resolve: (ctx: any) => ({
        filter:
          '_type == "sustainabilityModule" && defined(slug.current) && slug.current match $pattern',
        params: { pattern: `about/sustainability/${ctx.params.slug}` },
      }),
    },
    {
      route: localizedRoutes('/who-we-serve/:slug'),
      resolve: (ctx: any) => ({
        filter:
          '_type == "industryPage" && defined(slug.current) && slug.current == $full && coalesce(__i18n_lang, language) == $locale',
        params: {
          full: `who-we-serve/${ctx.params.slug}`,
          locale: getLocaleFromPath(ctx.path),
        },
      }),
    },
    {
      route: localizedRoutes('/:slug'),
      resolve: (ctx: any) => ({
        filter:
          '_type == "dynamicPage" && defined(slug.current) && slug.current == $slug && coalesce(__i18n_lang, language) == $locale',
        params: {
          slug: ctx.params.slug,
          locale: getLocaleFromPath(ctx.path),
        },
      }),
    },
  ],
  locations: locate,
}
