/**
 * This plugin contains all the logic for setting up the `Settings` singleton
 */
import { contextDocumentTypeName } from '@sanity/assist'
import { definePlugin } from 'sanity'
import { StructureBuilder, type StructureResolver } from 'sanity/structure'

export const menusPlugin = definePlugin<{ type: string }>(({ type }) => {
  return {
    name: 'navigation',
    document: {
      // Hide 'Settings' from new document options
      // https://user-images.githubusercontent.com/81981/195728798-e0c6cf7e-d442-4e58-af3a-8cd99d7fcc28.png
      newDocumentOptions: (prev, { creationContext }) => {
        if (creationContext.type === 'global') {
          return prev.filter((templateItem) => templateItem.templateId !== type)
        }

        return prev
      },
      // Removes the "duplicate" action on the "settings" singleton
      actions: (prev, { schemaType }) => {
        if (schemaType === type) {
          return prev.filter(({ action }) => action !== 'duplicate')
        }

        return prev
      },
    },
  }
})
// Document types that support internationalization
const INTERNATIONALIZED_SINGLETONS = [
  {
    id: 'whoWeServe',
    _type: 'whoWeServe',
    title: 'Who We Serve Landing Page',
  },
]

// Supported languages
const LANGUAGES = [
  { id: 'en', title: 'English' },
  { id: 'de', title: 'German' },
  { id: 'pl', title: 'Polish' },
]

// Helper: build language-specific document list items for a given type
const languageDocumentItems = (S: StructureBuilder, type: string, label: string) =>
  LANGUAGES.map((language) => {
    // For English, include documents without language field
    const filter =
      language.id === 'en'
        ? '_type == $type && (language == $lang || !defined(language))'
        : '_type == $type && language == $lang'

    return S.listItem()
      .title(`${label} (${language.title})`)
      .child(
        S.documentList()
          .id(`${type}-${language.id}`)
          .title(`${label} (${language.title})`)
          .filter(filter)
          .params({ type, lang: language.id })
          .canHandleIntent((intentName, params) => {
            if (intentName === 'create') {
              return params.template === `${type}-${language.id}`
            }
            return false
          })
          .menuItems([
            S.menuItem()
              .title(`Create new ${label}`)
              .intent({
                type: 'create',
                params: {
                  type: type,
                  template: `${type}-${language.id}`,
                },
              }),
          ]),
      )
  })

// Helper function to create internationalized singleton items
const internationalizedSingletonListItem = (
  S: StructureBuilder,
  singleton: { id: string; _type: string; title: string },
) =>
  S.listItem()
    .title(singleton.title)
    .id(singleton.id)
    .child(
      S.list()
        .title(singleton.title)
        .id(singleton.id)
        .items(
          LANGUAGES.map((language) =>
            S.documentListItem()
              .schemaType(singleton._type)
              .id(language.id === 'en' ? singleton.id : `${singleton.id}-${language.id}`)
              .title(`${singleton.title} (${language.title})`),
          ),
        )
        .canHandleIntent(
          (intentName, params) => intentName === 'edit' && params.id.startsWith(singleton.id),
        ),
    )

const singletonListItem = (S: StructureBuilder, typeName: string, title?: string) =>
  S.listItem()
    .title(title || typeName)
    .id(typeName)
    .child(S.document().schemaType(typeName).documentId(typeName))

export const menusStructure = (): StructureResolver => {
  return (S) => {
    S.documentTypeListItem(contextDocumentTypeName)
    const defaultListItems = S.documentTypeListItems().filter(
      (listItem) =>
        listItem.getId() !== 'navigation_v2' &&
        listItem.getId() !== 'secondaryMenu' &&
        listItem.getId() !== 'person' &&
        listItem.getId() !== 'media' &&
        listItem.getId() !== 'hero' &&
        listItem.getId() !== 'department' &&
        listItem.getId() !== 'departments' &&
        listItem.getId() !== 'location' &&
        listItem.getId() !== 'esgCard' &&
        listItem.getId() !== 'productGroupV2' &&
        listItem.getId() !== 'productV2' &&
        listItem.getId() !== 'productCategoryV2' &&
        listItem.getId() !== 'sector' &&
        listItem.getId() !== 'blog' &&
        listItem.getId() !== 'linkLeadText' &&
        listItem.getId() !== 'client' &&
        listItem.getId() !== 'cisionNews' &&
        listItem.getId() !== 'cta' &&
        listItem.getId() !== 'globalCta' &&
        listItem.getId() !== 'ctaCollection' &&
        listItem.getId() !== 'sponsor' &&
        listItem.getId() !== 'menus' &&
        listItem.getId() !== 'landingPage' &&
        listItem.getId() !== 'insights' &&
        listItem.getId() !== 'pastWebinars' &&
        listItem.getId() !== 'pastEvents' &&
        listItem.getId() !== 'webinar' &&
        listItem.getId() !== 'companyOverview' &&
        listItem.getId() !== 'alliancesPartners' &&
        listItem.getId() !== 'distributionProducts' &&
        listItem.getId() !== 'someOfOurCustomer' &&
        listItem.getId() !== 'corporateGovernance' &&
        listItem.getId() !== 'listingPages' &&
        listItem.getId() !== 'investors' &&
        listItem.getId() !== 'sustainability' &&
        listItem.getId() !== 'sustainabilityModule' &&
        listItem.getId() !== 'productOverview' &&
        listItem.getId() !== 'sponsorship' &&
        listItem.getId() !== 'boardManagementShare' &&
        listItem.getId() !== 'policies' &&
        listItem.getId() !== 'offices' &&
        listItem.getId() !== 'reportPresentation' &&
        listItem.getId() !== 'speaker' &&
        listItem.getId() !== 'event' &&
        listItem.getId() !== 'blogTags' &&
        listItem.getId() !== 'blogCategory' &&
        listItem.getId() !== 'blogAuthor' &&
        listItem.getId() !== 'blogAuthor' &&
        listItem.getId() !== 'resourceAuthor' &&
        listItem.getId() !== 'resourceCategory' &&
        listItem.getId() !== 'resource' &&
        listItem.getId() !== 'whoWeServe' &&
        listItem.getId() !== 'industryPage' &&
        listItem.getId() !== 'whyInvestInZalaris' &&
        listItem.getId() !== 'debtFinancing' &&
        listItem.getId() !== 'getInTouch' &&
        listItem.getId() !== 'newsletter' &&
        listItem.getId() !== 'redirects' &&
        listItem.getId() !== 'thankYou' &&
        listItem.getId() !== 'thankYouforfeedback' &&
        listItem.getId() !== 'youropinionisimportant' &&
        listItem.getId() !== 'legalnotice' &&
        listItem.getId() !== 'hrLandscape' &&
        listItem.getId() !== 'zoomInfoUnSubscribe' &&
        listItem.getId() !== 'luggageTag' &&
        listItem.getId() !== 'euPayTransparencySurvey',
    )

    const esgCardsListItem = S.documentTypeListItem('esgCard').title('ESG Cards')

    const productGroupListItemV2 = S.listItem()
      .title('Product Groups')
      .child(
        S.list()
          .title('Product Groups (by language)')
          .items(languageDocumentItems(S, 'productGroupV2', 'Product Groups')),
      )
    const productListItemV2 = S.listItem()
      .title('Products')
      .child(
        S.list()
          .title('Products (by language)')
          .items(languageDocumentItems(S, 'productV2', 'Products')),
      )
    const productCategoryListItemV2 = S.listItem()
      .title('Product Categories')
      .child(
        S.list()
          .title('Product Categories (by language)')
          .items(languageDocumentItems(S, 'productCategoryV2', 'Product Categories')),
      )

    const linkLeadTextListItem = S.documentTypeListItem('linkLeadText').title(
      'Centralized Buttons and Links',
    )

    const boardManagementShareListItem = S.listItem()
      .title('Share and debt')
      .child(
        S.list()
          .title('Content')
          .items([
            S.documentTypeListItem('boardManagementShare').title('Shareholders'),
            singletonListItem(S, 'debtFinancing', 'Debt Financing'),
          ]),
      )

    const corporateSponsorship = S.listItem()
      .title('Corporate Sponsorship')
      .child(
        S.list()
          .title('Corporate Sponsorship Content')
          .items([
            internationalizedSingletonListItem(S, {
              id: 'sponsorship',
              _type: 'sponsorship',
              title: 'Corporate Sponsorship',
            }),
            S.documentTypeListItem('sponsor').title('Sponsored Organizations'),
          ]),
      )

    const sustainabilityListItems = S.listItem()
      .title('Sustainability')
      .child(
        S.list()
          .title('Sustainability Content')
          .items([
            internationalizedSingletonListItem(S, {
              id: 'sustainability',
              _type: 'sustainability',
              title: 'Sustainability Landing Page',
            }),
            S.listItem()
              .title('Sustainability Sections (by language)')
              .child(
                S.list()
                  .title('Sustainability Sections (by language)')
                  .items(
                    languageDocumentItems(S, 'sustainabilityModule', 'Sustainability Sections'),
                  ),
              ),
          ]),
      )
    const clientAndSector = S.listItem()
      .title('Our Customers')
      .child(
        S.list()
          .title(' Content')
          .items([
            S.listItem()
              .title('Customers (by language)')
              .child(
                S.list()
                  .title('Customers (by language)')
                  .items(languageDocumentItems(S, 'client', 'Customers')),
              ),
            S.documentTypeListItem('sector').title('Industry Sectors'),
          ]),
      )

    const webinarContent = S.listItem()
      .title('Events & Webinars Content')
      .child(
        S.list()
          .title(' Content')
          .items([
            S.listItem()
              .title('All Events & Webinars (by language)')
              .child(
                S.list()
                  .title('Events & Webinars (by language)')
                  .items(languageDocumentItems(S, 'webinar', 'Events & Webinars')),
              ),

            internationalizedSingletonListItem(S, {
              id: 'pastWebinars',
              _type: 'pastWebinars',
              title: 'Past Webinars Landing Page',
            }),
            internationalizedSingletonListItem(S, {
              id: 'pastEvents',
              _type: 'pastEvents',
              title: 'Past Events Landing Page',
            }),
            S.listItem()
              .title('All Speakers (by language)')
              .child(
                S.list()
                  .title('Speakers (by language)')
                  .items(languageDocumentItems(S, 'speaker', 'Speakers')),
              ),
          ]),
      )
    const whoWeServe = S.listItem()
      .title('Who We Serve')
      .child(
        S.list()
          .title('Content')
          .items([
            internationalizedSingletonListItem(S, {
              id: 'whoWeServe',
              _type: 'whoWeServe',
              title: 'Who We Serve Landing Page',
            }),
            S.listItem()
              .title('All Industries (by language)')
              .child(
                S.list()
                  .title('Industries (by language)')
                  .items(languageDocumentItems(S, 'industryPage', 'Industries')),
              ),
          ]),
      )

    const getInTouch = S.listItem()
      .title('Miscellaneous Pages')
      .child(
        S.list()
          .title(' Content')
          .items([
            internationalizedSingletonListItem(S, {
              id: 'getInTouch',
              _type: 'getInTouch',
              title: ' Get In Touch Landing Page',
            }),
            internationalizedSingletonListItem(S, {
              id: 'thankYou',
              _type: 'thankYou',
              title: ' Thank You Page',
            }),
            internationalizedSingletonListItem(S, {
              id: 'thankYouforfeedback',
              _type: 'thankYouforfeedback',
              title: ' Thank You For Feedback Page',
            }),
            internationalizedSingletonListItem(S, {
              id: 'newsletter',
              _type: 'newsletter',
              title: ' Newsletter',
            }),
            internationalizedSingletonListItem(S, {
              id: 'youropinionisimportant',
              _type: 'youropinionisimportant',
              title: 'Your opinion is important for us',
            }),
            internationalizedSingletonListItem(S, {
              id: 'legalnotice',
              _type: 'legalnotice',
              title: 'Legal Notice',
            }),
            singletonListItem(S, 'hrLandscape', 'HR Landscape (Questionnaire Page)'),
            singletonListItem(S, 'zoomInfoUnSubscribe', ' Zoominfo Unsubscribe Page'),
            singletonListItem(S, 'luggageTag', ' Luggage Tag Page'),
            singletonListItem(S, 'euPayTransparencySurvey', 'EU Pay Transparency Survey (Page)'),
          ]),
      )

    const resourceContent = S.listItem()
      .title('Resource Library Content')
      .child(
        S.list()
          .title(' Content')
          .items([
            S.listItem()
              .title('All Resources (by language)')
              .child(
                S.list()
                  .title('Resources (by language)')
                  .items(languageDocumentItems(S, 'resource', 'Resources')),
              ),
            S.documentTypeListItem('resourceCategory').title('Resource Library Categories'),
            S.listItem()
              .title('All Resource Authors (by language)')
              .child(
                S.list()
                  .title('Resource Authors (by language)')
                  .items(languageDocumentItems(S, 'resourceAuthor', 'Resource Authors')),
              ),
          ]),
      )

    const blogContent = S.listItem()
      .title('Blog Content')
      .child(
        S.list()
          .title(' Content')
          .items([
            S.listItem()
              .title('All Blogs (by language)')
              .child(
                S.list()
                  .title('Blogs (by language)')
                  .items(languageDocumentItems(S, 'blog', 'Blogs')),
              ),
            S.documentTypeListItem('blogCategory').title('Blog Categories'),
            S.listItem()
              .title('All Blog Authors (by language)')
              .child(
                S.list()
                  .title('Blog Authors (by language)')
                  .items(languageDocumentItems(S, 'blogAuthor', 'Blog Authors')),
              ),

            S.documentTypeListItem('blogTags').title('Blog Tags'),
          ]),
      )

    const peopleListItem = S.listItem()
      .title('People')
      .child(
        S.list()
          .title(' Content')
          .items([
            S.documentTypeListItem('person').title('People'),
            S.documentTypeListItem('department').title('Department /(not active)'),
          ]),
      )

    return S.list()
      .title('Content')
      .items([
        internationalizedSingletonListItem(S, {
          id: 'navigation_v2',
          _type: 'navigation_v2',
          title: 'Navigation',
        }),

        S.divider(),

        internationalizedSingletonListItem(S, {
          id: 'landingPage',
          _type: 'landingPage',
          title: 'Landing Page',
        }),

        whoWeServe,

        internationalizedSingletonListItem(S, {
          id: 'companyOverview',
          _type: 'companyOverview',
          title: 'Company Overview',
        }),

        internationalizedSingletonListItem(S, {
          id: 'distributionProducts',
          _type: 'distributionProducts',
          title: 'Distribution & Products',
        }),

        sustainabilityListItems,

        singletonListItem(S, 'investors', 'Investors'),

        singletonListItem(S, 'whyInvestInZalaris', 'Why Invest In Zalaris'),

        boardManagementShareListItem,
        singletonListItem(S, 'reportPresentation', 'Reports and Presentations'),

        singletonListItem(S, 'corporateGovernance', 'Corporate Governance'),

        S.divider(),

        productCategoryListItemV2,
        productGroupListItemV2,
        productListItemV2,

        internationalizedSingletonListItem(S, {
          id: 'insights',
          _type: 'insights',
          title: 'Customers & Resources',
        }),

        webinarContent,
        blogContent,
        resourceContent,

        S.divider(),
        internationalizedSingletonListItem(S, {
          id: 'cisionNews',
          _type: 'cisionNews',
          title: 'News',
        }),

        corporateSponsorship,

        internationalizedSingletonListItem(S, {
          id: 'alliancesPartners',
          _type: 'alliancesPartners',
          title: 'Alliances and Partners',
        }),

        singletonListItem(S, 'offices', 'Offices'),
        S.divider(),
        internationalizedSingletonListItem(S, {
          id: 'policies',
          _type: 'policies',
          title: 'Our Policies',
        }),
        getInTouch,
        S.divider(),

        peopleListItem,
        clientAndSector,
        linkLeadTextListItem,

        singletonListItem(S, 'ctaCollection', 'CTA Collection'),
        S.documentTypeListItem('redirects').title('Redirect URL'),
        S.documentTypeListItem('globalCta').title('Global CTA'),
        S.divider(),
        ...defaultListItems,
        S.divider(),
      ])
  }
}
