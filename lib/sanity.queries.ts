import { availableDocumentTypes } from 'lib/types'
import { groq } from 'next-sanity'

import {
  alliancesPartnersFields,
  announcementFields,
  blogFields,
  boardManagementShareFields,
  button,
  categoryFieldsV2,
  clientsField,
  companyOverviewFields,
  corporateGovernanceFields,
  dynamicPageFields,
  euPayTransparencyFields,
  getInTouchFields,
  groupFieldsV2,
  hrLandscapeFields,
  industryPageFields,
  insightsFields,
  investorsFields,
  landingPageFields,
  locationFields,
  luggagePageFields,
  newsFields,
  newsletterFields,
  officesFields,
  ourPoliciesFields,
  pastEventsPageFields,
  pastWebinarPageFields,
  personQuery,
  productFieldsV2,
  reportPresentationFields,
  resourceFields,
  shareHolderCenterFields,
  sponsorshipsFields,
  sustainabilityFields,
  sustainabilityModuleFields,
  thankYouFeedbackFields,
  thankYouFields,
  webinarFields,
  whoWeServePageFields,
  whyInvestInZalarisFields,
  yourOpinionMattersFields,
  zoomInfoUnSubscribeFields,
} from './queryFields'

export const menu_v2 = groq`
    title,
    message,
     featuredResources{
        title,
        description,
      "image": resources->image.asset->url,
      "image1": resources->heroImage.asset->url,
       "resourceSlug": resources->slug.current,
       "resourceType": resources->_type,
        "button": button { ${button} }
    },
     featuredWebcast{
        title,
        description,
      "image": image.asset->url,
      "button": button { ${button} }
    },
    hasSubMenus,
    "pageUrl": select(
        hasSubMenus == false && page.linkType== 'page' => page.page,
        hasSubMenus == false && page.linkType== 'externalUrl' => page.externalUrl,
        (hasSubMenus == false || !defined(hasSubMenus)) && page.linkType== 'referencePage' => page.referencePage->slug.current,
    ),
    "mainMenuLandingPage": {
        "title":select(
                hasSubMenus == true && hasMainMenuLandingPage == true  => mainMenuLandingPage.title
        ),
        "pageUrl":select(
            hasSubMenus == true && hasMainMenuLandingPage == true && mainMenuLandingPage.page.linkType== 'page'  => mainMenuLandingPage.page.page,
            hasSubMenus == true && hasMainMenuLandingPage == true && mainMenuLandingPage.page.linkType== 'externalLink'  => mainMenuLandingPage.page.externalLink,
            hasSubMenus == true && hasMainMenuLandingPage == true && mainMenuLandingPage.page.linkType== 'referencePage'  => mainMenuLandingPage.page.referencePage->slug.current,
        ),
    },
    hasMainMenuLandingPage,
    "subMenus" : select(
        hasSubMenus == true => subMenus[]{
            header,
            title,
            hasSecondarySubMenus,
            hasSubMenuLandingPage,
            "subMenuLandingPage":{
                  "title":select(
                      hasSubMenuLandingPage == true => subMenuLandingPage.title
                  ),
                  "pageUrl":select(
                      hasSubMenuLandingPage == true && subMenuLandingPage.page.linkType== 'page'  => subMenuLandingPage.page.page,
                      hasSubMenuLandingPage == true && subMenuLandingPage. page.linkType== 'externalLink'  => subMenuLandingPage.page.externalLink,
                      hasSubMenuLandingPage == true && subMenuLandingPage.page.linkType== 'referencePage'  => subMenuLandingPage.page.referencePage->slug.current,
                  ),
              },
            "pageUrl": select(
                hasSecondarySubMenus == false  && page.linkType == "referencePage" => page.referencePage->slug.current,
                hasSecondarySubMenus == false  && page.linkType == "externalUrl" => page.externalUrl,
                hasSecondarySubMenus == false  && page.linkType == "page" => page.page,
            ),
            "secondarySubMenus": select(
            hasSecondarySubMenus == true => secondarySubMenus[]{
                title,
                "pageUrl": select(
                    page.linkType == "referencePage" => page.referencePage->slug.current,
                    page.linkType == "externalLink" => page.externalLink,
                    page.linkType == "page" => page.page,
                    ),
                }
            )
        }
    )
`
export const pageFields = groq`
    title,
    'pageUrl':select(
            siteOptions=='global' && pageLinkType=='page' => globalSlug,
            siteOptions=='corporate' && pageLinkType=='page' => corporateSlug,
            siteOptions=='consulting' && pageLinkType=='page' => consultingSlug,
            siteOptions=='outsourcing' && pageLinkType=='page' => outsourcingSlug,
            pageLinkType=='externalUrl' => 'externalUrl'
    ),
    menuType,
    'subMenus': select(
        corporateSlug=='/investors' => investors_subMenus[]{
            title,
            'pageUrl': page,
            "secondarySubmenus": select(
             page=="/investors/share_information" => share_information_subMenus[]{
               title,
               page,
               "pageUrl":select(
                 page=="share_price_information" => externalUrl,
                 page != "share_price_information" => page
               )
           },
             
             page=="/investors/shareholder_center" => shareholder_center_subMenus[]{
               title,
               page,
               "pageUrl":select(
                 page=="primary_insiders" => externalUrl,
                 page != "share_price_information" => page
               )
           },
           page=="/investors/corporate_governance" => corporate_governance_subMenus[]{
               title,
               "pageUrl": page
           }
            
           )
        },
        corporateSlug=='/sustainability' => sustainability_subMenus[]{
            title,
            'pageUrl':page->slug.current
        },
        outsourcingSlug =='/outsourcing/hr_&_payroll_services' => hr_payroll_services_subMenus[]{
            title,
            'pageUrl':'/outsourcing/hr_&_payroll_services/' + page->slug.current
        },
        outsourcingSlug =='/outsourcing/hr_&_payroll_solutions' => hr_payroll_solutions_submenus[]{
            title,
            'pageUrl':'/outsourcing/hr_&_payroll_solutions/' + page->slug.current
        },
        outsourcingSlug =='/outsourcing/insights' => outsourcing_insights_subMenus[]{
            title,
            'pageUrl': page
        },
        consultingSlug =='/consulting/sap_products_&_services' => sap_products_services_subMenus[]{
            title,
            'pageUrl':'/consulting/sap_products_&_services/' + page->slug.current
        },
        consultingSlug =='/consulting/insights' => consulting_insights_subMenus[]{
            title,
            'pageUrl': page
        }
      )
`

export const navigationQuery = groq`*[_type == 'navigation']{
    logos{
        "corporateLogoUrl": corporate.asset->url,
        "consultingLogoUrl": consulting.asset->url,	
        "outsourcingLogoUrl": outsourcing.asset->url,
    },
    globalMenu[]{
        page{${pageFields}}
    },
    corporate[]{
        page{${pageFields}}
    },
    outsourcing[]{
        page{${pageFields}}
    },
    consulting[]{
        page{${pageFields}}
    },
    footer[]{
        title,
        subColumns[]{
            subColumnTitle,
            rows[]{
                menuSectionTitle,
                menusItem[]{
                title,
                marginTop,
                ${pageFields}
                },
            },
        },
    },
    bottomPanel{
        copyRight,
        address,
        phone,
        socialMedia{
            XLink,
            linkedinLink,
            facebookLink,
            youtubeLink,
            instagramLink,
        },
    }
  }[0]`

const globalMenuFields = groq`
    title,
    hasSubMenus,
    "pageUrl": select(
        // Handle direct page URLs (most common case)
        defined(page) && !defined(page.linkType) => page,
        // Handle External Link type
        defined(page) && page.linkType== 'externalLink' => page.externalLink,
        // Handle Page type
        defined(page) && page.linkType== 'page' => page.page,
      
        // Handle Reference Page type
        defined(page) && page.linkType== 'referencePage' => page.referencePage->slug.current,
       
        // Handle mainMenuLandingPage if no direct page
        defined(mainMenuLandingPage.page) && !defined(mainMenuLandingPage.page.linkType) => mainMenuLandingPage.page,
        defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'externalLink' => mainMenuLandingPage.page.externalLink,
        defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'page' => mainMenuLandingPage.page.page,
        defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'referencePage' => mainMenuLandingPage.page.referencePage->slug.current,
        null
    ),
    "mainMenuLandingPage": {
        "title": mainMenuLandingPage.title,
        "pageUrl": select(
            defined(mainMenuLandingPage.page) && !defined(mainMenuLandingPage.page.linkType) => mainMenuLandingPage.page,
            defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'externalLink' => mainMenuLandingPage.page.externalLink,
            defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'page' => mainMenuLandingPage.page.page,
            defined(mainMenuLandingPage.page) && mainMenuLandingPage.page.linkType== 'referencePage' => mainMenuLandingPage.page.referencePage->slug.current,
            null
        ),
    },
    hasMainMenuLandingPage,
    "subMenus": select(
        hasSubMenus == true => subMenus[]{
            header,
            title,
            hasSecondarySubMenus,
            hasSubMenuLandingPage,
            "subMenuLandingPage": {
                "title": subMenuLandingPage.title,
                "pageUrl": select(
                    defined(subMenuLandingPage.page) && !defined(subMenuLandingPage.page.linkType) => subMenuLandingPage.page,
                    defined(subMenuLandingPage.page) && subMenuLandingPage.page.linkType== 'externalLink' => subMenuLandingPage.page.externalLink,
                    defined(subMenuLandingPage.page) && subMenuLandingPage.page.linkType== 'page' => subMenuLandingPage.page.page,
                    defined(subMenuLandingPage.page) && subMenuLandingPage.page.linkType== 'referencePage' => subMenuLandingPage.page.referencePage->slug.current,
                    null
                ),
            },
            "pageUrl": select(
                defined(page) && !defined(page.linkType) => page,
                defined(page) && page.linkType == "externalLink" => page.externalLink,
                defined(page) && page.linkType == "referencePage" => page.referencePage->slug.current,
                defined(page) && page.linkType == "page" => page.page,
                null
            ),
          
        }
    )
`

export const navigation_v2_Query = groq`*[_type == 'navigation_v2']{
    logos{
        "corporateLogoUrl": corporate.asset->url,
        "consultingLogoUrl": consulting.asset->url,	
        "outsourcingLogoUrl": outsourcing.asset->url,
    },
    languages,
    globalMenu{
        consultingGlobalMenus[]{${globalMenuFields}},
        outsourcingGlobalMenus[]{${globalMenuFields}},
        corporateGlobalMenus[]{${globalMenuFields}}
    },
    corporate{
        title,
        menus[]{${menu_v2}}
    },
    outsourcing{
        title,
        menus[]{${menu_v2}}
    },
    consulting{
        title,
        menus[]{${menu_v2}}
    },
    whoWeServe{
        title,
        menus[]{${menu_v2}}
    },
     footer[]{
        title,
        subColumns[]{
            subColumnTitle,
            rows[]{
                menuSectionTitle,
                menusItem[]{
                title,
                marginTop,
                pageUrl,
                },
            },
        },
    },
    bottomPanel{
        copyRight,
        address,
        phone,
        socialMedia{
            XLink,
            linkedinLink,
            facebookLink,
            youtubeLink,
            instagramLink,
        },
    }
  }[0]`
export const getAllClients = () => groq`
*[_type == "client"]{${clientsField}}`
export const indexQuery = groq`
*[_type == "news"] | order(date desc, _updatedAt desc) {
  ${newsFields}
}`

export const documentSlugsQuery = groq`
*[_type == $documentType && defined(slug.current)][].slug.current`

export const glossaryFields = `
  _id,
  _type,
  word,
  "slug": slug.current,
  letterGroup,
  image{
    ...,
    "url": asset->url
  },
  description,
  blogLinks[]{
    _key,
    title,
    url
  },
  seo,
  locale
`

// Build queries with an injected locale clause (string)
export const allGlossaryTerms = (localeClause = '') => `
  *[_type == "glossary" ${localeClause}] | order(word asc) {
    ${glossaryFields}
  }
`

export const glossaryByLetter = (localeClause = '') => `
  *[_type == "glossary" && letterGroup == $letter ${localeClause}] | order(word asc) {
    ${glossaryFields}
  }
`

export const glossaryBySlug = (localeClause = '') => `
  *[_type == "glossary" && slug.current == $slug ${localeClause}][0]{
    ${glossaryFields}
  }
`

export const glossaryByLetterAndSlug = (localeClause = '') => `
  *[_type == "glossary" && letterGroup == $letter && slug.current == $slug ${localeClause}][0]{
    ${glossaryFields}
  }
`
export const glossaryLandingPage = (localeClause = '') => `
  *[_type == "glossaryLandingPage" ${localeClause}][0]{
    title, intro, hero, seo, locale
  }
`

export const glossaryLetterPage = (localeClause = '') => `
  *[_type == "glossaryLetterPage" && letter == $letter ${localeClause}][0]{
    letter, title, intro, seo, locale
  }
`
export const dynamicPageBySlugQuery = groq`
    *[_type == "dynamicPage" && slug.current == $slug && language == $language][0]{
        ${dynamicPageFields}
    }
`

export const dynamicPageSlugsQuery = groq`
    *[_type == "dynamicPage" && defined(slug.current)]{
        "slug": slug.current,
        language
    }
`

export function getAllDocuments(documentType: availableDocumentTypes) {
  const baseQuery = `*[_type == "${documentType}"]`
  let query: string = ''
  switch (documentType) {
    case 'cisionNews':
      query = baseQuery + `{ ${newsFields} }`
      break
    case 'blog':
      query = baseQuery + `{ ${blogFields} }`
      break
    case 'offices':
      query = baseQuery + `{ ${officesFields} }`
      break
    case 'location':
      query = baseQuery + `{ ${locationFields} }`
      break
    case 'insights':
      query = baseQuery + `{ ${insightsFields} }`
      break
    case 'clients':
      query = baseQuery + `{ ${clientsField} }`
      break
    case 'productCategoryV2':
      query = baseQuery + `{ ${categoryFieldsV2} }`
      break
    case 'productGroupV2':
      query = baseQuery + `{ ${groupFieldsV2} }`
      break
    case 'productV2':
      query = baseQuery + `{ ${productFieldsV2} }`

      break
    case 'sustainability':
      query = baseQuery + `{ ${sustainabilityFields} }`
      break
    case 'sustainabilityModule':
      query = baseQuery + `{ ${sustainabilityModuleFields} }`
      break
    case 'investors':
      query = baseQuery + `{ ${investorsFields} }`
      break
    case 'announcement':
      query = baseQuery + `{ ${announcementFields} }`
      break
    case 'companyOverview':
      query = baseQuery + `{ ${companyOverviewFields} }`
      break
    case 'distributionProducts':
      query = baseQuery + `{ ${companyOverviewFields} }`
      break
    case 'alliancesPartners':
      query = baseQuery + `{ ${alliancesPartnersFields} }`
      break
    case 'webinar':
      query = baseQuery + `{ ${webinarFields} }`
      break
    case 'reportPresentation':
      query = baseQuery + `{ ${reportPresentationFields} }`
      break
    case 'boardManagementShare':
      query = baseQuery + `{ ${boardManagementShareFields} }`
      break
    case 'resource':
      query = baseQuery + `{ ${resourceFields} }`
      break
    case 'pastEvents':
      query = baseQuery + `{ ${pastEventsPageFields} }`
      break
    case 'industryPage':
      query = baseQuery + `{ ${industryPageFields} }`
      break
    case 'dynamicPage':
      query = baseQuery + `{ ${dynamicPageFields} }`
      break

    default:
      query =
        baseQuery +
        `{
                    _id,
                    _type,
                    _createdAt,
                    _updatedAt
                }`
  }
  return groq`${query}`
}

export function getDocumentWithSlugAndFields(
  documentType: availableDocumentTypes,
  slug?: string,
): string {
  const baseQuery = `*[_type == "${documentType}"${
    slug ? ' && slug.current == "' + slug + '"' : ''
  }][0]`
  let query: string = ''

  switch (documentType) {
    case 'landingPage':
      query = baseQuery + `{ ${landingPageFields} }`
      break
    case 'whoWeServe':
      query = baseQuery + `{ ${whoWeServePageFields} }`
      break
    case 'cisionNews':
      query = baseQuery + `{ ${newsFields} }`
      break
    case 'blog':
      query = baseQuery + `{ ${blogFields} }`
      break
    case 'offices':
      query = baseQuery + `{ ${officesFields} }`
      break
    case 'location':
      query = baseQuery + `{ ${locationFields} }`
      break
    case 'insights':
      query = baseQuery + `{ ${insightsFields} }`
      break
    case 'clients':
      query = baseQuery + `{ ${clientsField} }`
      break
    case 'productCategoryV2':
      query = baseQuery + `{ ${categoryFieldsV2} }`
      break
    case 'productGroupV2':
      query = baseQuery + `{ ${groupFieldsV2} }`
      break
    case 'productV2':
      query = baseQuery + `{ ${productFieldsV2} }`
      break
    case 'sustainability':
      query = baseQuery + `{ ${sustainabilityFields} }`
      break
    case 'sustainabilityModule':
      query = baseQuery + `{ ${sustainabilityModuleFields} }`
      break
    case 'corporateGovernance':
      query = baseQuery + `{ ${corporateGovernanceFields} }`
      break
    case 'investors':
      query = baseQuery + `{ ${investorsFields} }`
      break
    case 'sponsorship':
      query = baseQuery + `{ ${sponsorshipsFields} }`
      break
    case 'companyOverview':
      query = baseQuery + `{ ${companyOverviewFields} }`
      break
    case 'distributionProducts':
      query = baseQuery + `{ ${companyOverviewFields} }`
      break
    case 'alliancesPartners':
      query = baseQuery + `{ ${alliancesPartnersFields} }`
      break
    case 'reportPresentation':
      query = baseQuery + `{ ${reportPresentationFields} }`
      break
    case 'boardManagementShare':
      query = baseQuery + `{ ${boardManagementShareFields} }`
      break
    case 'shareHolderCenter':
      query = baseQuery + `{ ${shareHolderCenterFields} }`
      break
    case 'webinar':
      query = baseQuery + `{ ${webinarFields} }`
      break
    case 'pastWebinars':
      query = baseQuery + `{ ${pastWebinarPageFields} }`
      break
    case 'pastEvents':
      query = baseQuery + `{ ${pastEventsPageFields} }`
      break
    case 'policies':
      query = baseQuery + `{ ${ourPoliciesFields} }`
      break
    case 'resource':
      query = baseQuery + `{ ${resourceFields} }`
      break
    case 'industryPage':
      query = baseQuery + `{ ${industryPageFields} }`
      break
    case 'whyInvestInZalaris':
      query = baseQuery + `{ ${whyInvestInZalarisFields} }`
      break
    case 'debtFinancing':
      query = baseQuery + `{ ${whyInvestInZalarisFields} }`
      break
    case 'getInTouch':
      query = baseQuery + `{ ${getInTouchFields} }`
      break
    case 'newsletter':
      query = baseQuery + `{ ${newsletterFields} }`
      break
    case 'thankYou':
      query = baseQuery + `{ ${thankYouFields} }`
      break
    case 'thankYouforfeedback':
      query = baseQuery + `{ ${thankYouFeedbackFields} }`
      break
    case 'youropinionisimportant':
      query = baseQuery + `{ ${yourOpinionMattersFields} }`
      break
    case 'luggageTag':
      query = baseQuery + `{ ${luggagePageFields} }`
      break
    case 'legalnotice':
      query = baseQuery + `{ ${thankYouFields} }`
      break
    case 'zoomInfoUnSubscribe':
      query = baseQuery + `{ ${zoomInfoUnSubscribeFields} }`
      break
    case 'hrLandscape':
      query = baseQuery + `{ ${hrLandscapeFields} }`
      break
    case 'euPayTransparencySurvey':
      query = baseQuery + `{ ${euPayTransparencyFields} }`
      break
    case 'person':
      query = baseQuery + `{ ${personQuery} }`
      break
    case 'dynamicPage':
      query = baseQuery + `{ ${dynamicPageFields} }`
      break
    default:
      query =
        baseQuery +
        `{
                    _id,
                    _type,
                    _createdAt,
                    _updatedAt
                }`
  }
  return groq`${query}`
}
