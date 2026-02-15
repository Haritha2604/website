import { groq } from 'next-sanity'

export const button = groq`
  link,
  text{
    customText,
    "linkLeadText":linkLeadText->valueText
  }
`

export const image = groq`
  "url": image.asset->url,
  "image": image,
`
const topLevelPanelFields = groq`
  contentSection{
    heading,
    slug,
    "slug": slug.current,
    description,
    content,
    button,
    position
  },
  "image": {${image}}
`
export const heroQuery = groq`
  showHero,
  hero_title,
  media{
    mediaType,
    image,
    video,
    "imageUrl": image.asset->url,
    "videoUrl": video.asset->url,
    alt
  }
`

export const productCtaFields = groq`
    title,
    description,
    content,
    "image":image.asset->url
`
export const bannerCtaFields = groq`
  "image":{${image}},
  description,
  button{${button}}
`

export const careerCtaFields = groq`
  "image":{${image}},
  "alt": image.alt,
  title,
  description,
  button{${button}}
`
export const globalCtaFields = groq`
    title,
    description,
    content,
    "image":image.asset->url,
    alt,
    locale
`

export const ctaFields = groq`
  name,
  variant,
  bannerCta{${bannerCtaFields}},
  productCta{${productCtaFields}},
  careerCta{${careerCtaFields}},
  globalCta{${globalCtaFields}},
`

export const ctaPanelFields = groq`
  showCTA,
  options,
  globalCta->{
  title,
  description,
  formId,
  "image": image.asset->url,
  "alt": image.alt,
  },
  customGlobalCta{
  title,
  description,
  formId,
  "image": image.asset->url,
  "alt": image.alt,
  },
  localCta->{${ctaFields}},
`

export const clientsField = groq`
  _id,
  date,
  name,
  "logo": {
    "asset": logo,
    "url":logo.asset->url,
    alt,
  },
  "imageCustomersStory": {
    "asset":imageCustomersStory,
    "url":imageCustomersStory.asset->url,
    "alt": imageCustomersStory.alt
  },
  "managedServicesSlug": managedServicesSlug.current,
  'consultingSlug': consultingSlug.current,
  sector->{
    name,
    svg
  },
  hasStory,
  customerStory{
    title,
    description,
    "heroImage": {
      "url": heroImage.asset->url,
      "alt": heroImage.alt
    },
    employees,
    location,
    joinedYear,
    content,
    quote,
    date,
    topLevelPanel[]{${topLevelPanelFields}},   
  },
  technologicalScope,
  serviceScope,
  solution,
  seo
`
export const departmentQuery = groq`departments[]->{firstName, lastName, _id}`

export const personQuery = groq`
  firstName,
  middleName,
  lastName,
  position,
  ingress,
  content,
  email,
  phone,
  picture,
  "pictureUrl": picture.asset->url,
  "pictureAlt": picture.alt,
  slug,
  seo
`

export const newsFields = groq`
  _id,
  _type,
  name,
  itemsPerPage,
  title,
  people[]->{${personQuery}},
  "slug": slug.current,
  seo
`

export const relatedBlogFields = groq`
  _id,
  _type,
  title,
  hero,
  landingPageDescription,
  description,
  mainContent,
  date,
  author,
  blogCategorySilo,
  "heroImage":{
    "url": heroImage.asset->url,
    "image": heroImage
  },
  categories->{
    _id,
     name,
     "slug": slug.current,
  },
  tags[]->{
    _id,
    tagName,
    "slug": slug.current,
  },
 
    "writers": blogAuthor[]->{
    _id,
    title,
    jobTitle ,
    content,
    "image": image.asset->url,
    buttonLinkedin{${button}},
    buttonArticles{${button}},
  },
  _updatedAt,
  "slug": slug.current,
  seo
`

// Base fields for list/preview views

// Writer fields used in multiple places
export const writerFields = groq`
  _id,
  title,
  jobTitle,
  content,
  "image": image.asset->url,
  "alt": image.alt,
  buttonLinkedin{${button}},
  buttonArticles{${button}}
`

// Blog list fields (used for related blogs)
export const blogListFields = groq`
  _id,
  _type,
  title,
  description,
  mainContent,
  date,
  blogCategorySilo,
  "heroImage": {
    "url": heroImage.asset->url,
    "image": heroImage,
    "alt": heroImage.alt
  },
  "slug": slug.current,
  categories->{
    _id,
    name,
    "slug": slug.current
  },
  hero[]->{
    _id,
    name,
    "slug": slug.current
  },
  "writers": blogAuthor[]->{${writerFields}},
  tags[]->{
    _id,
    tagName,
    "slug": slug.current
  },
  seo
`

// Lighter version for landing page listings (excludes heavy mainContent)
export const blogListFieldsLight = groq`
  _id,
  _type,
  title,
  description,
  "characterCount": length(pt::text(mainContent)),
  date,
  blogCategorySilo,
  "heroImage": {
    "url": heroImage.asset->url,
    "image": heroImage,
    "alt": heroImage.alt
  },
  "slug": slug.current,
  categories->{
    _id,
    name,
    "slug": slug.current
  },
  hero[]->{
    _id,
    name,
    "slug": slug.current
  },
  "writers": blogAuthor[]->{${writerFields}},
  tags[]->{
    _id,
    tagName,
    "slug": slug.current
  }
`

export const blogFields = groq`
  ${blogListFields},
  landingPageDescription,
  mainContent,
  faq{
    title,
    items[]{
      question,
      answer
    }
  },
  mostPopularBlogs{
    title,
    "popularBlog": popularBlog[0...4] {
      "blog": blog->{
        title,
        description,
        "slug": slug.current,
        date,
        "heroImage": {
          "url": heroImage.asset->url,
          "image": heroImage
        },
        categories->{
          _id,
          name,
          "slug": slug.current
        }
      },
      button {${button}}
    }
  },
  "writers": blogAuthor[]->{${writerFields}},

  ctaPanel{${ctaPanelFields}},
  
   signUpForm{
    title,
    formId,
  },
  seo
`

export const blogLandingPageField = groq`
  _id,
  title,
  itemsPerPage,
  featuredBlog{
    blog->{${blogListFieldsLight}},
    button {${button}}
  },
  "relatedBlogs": *[_type == "blog" && language == $locale] | order(date desc) {
    ${blogListFieldsLight}
  },
  mostPopularBlogs{
    title,
    "popularBlog": popularBlog[0...4] {
      "blog": blog->{${blogListFieldsLight}},
      button {${button}}
    }
  },
  resourceBottomPanel{
    "image": image.asset->url,
    alt,
    title,
    description,
    button {${button}}
  },
  signUpForm{
    title,
    formId,
  },
  seo
`

export const resourceFields = groq`
  ${blogListFields},
  hero,
  author,
  landingPageDescription,
  mainContent,
  hasRelatedContentPanel,
  relatedContentPanel {
    contentItems[] {
      contentType,
      type,
      fileTitle,
      attachFile {
        "title": asset->title,
        "fileUrl": asset->url
      },
      blogReference->{
        title,
        "slug": slug.current
      },
      webinarReference->{
        title,
        "slug": slug.current
      }
    }
  },
  ctaPanel{${ctaPanelFields}},
  "writers": resourceAuthor[]->{${writerFields}},
   downloadForm{
    title,
    description,
    "image": image.asset->url,
    alt,
    formId,
  },
  seo
`

export const ResourceLandingPageField = groq`
  _id,
  title,
  itemsPerPage,
  featuredResource{
    resource->{${blogListFieldsLight}},
    button {${button}}
  },
  "relatedBlogs": *[_type == "resource" && language == $locale] | order(date desc) {
    ${blogListFieldsLight}
  },
  seo
`

// Resources panel used in multiple places
export const resourcesPanelFields = groq`
  heading,
  resources[]-> {
    title,
    description,
    "slug": slug.current,
    "type": _type,
    "image": image.asset->url,
    "heroImage": heroImage.asset->url,
    categories->{
      _id,
      name,
      "slug": slug.current
    }
  }
`

export const someOfOurCustomersFields = groq`
  _id,
  seo,
  title,
   sectors[]->{
    sector,
    "svg": svg->asset.url,
    "customers": customers[]->{
      "logo":logo,
      "name": name,
      alt,
    }
  },
  seo
`

export const customerStoriesFields = groq`
  title,
  filter{
    title,
    sectors[]->{
      name,
      svg
    },
    clearFields,
    featuredClient{
      featured->{${clientsField}},
      items[]->{${clientsField}}
    }
  },
  stories{//confusion with heroStory
      "heroStory":heroStory->{${clientsField}},
  },
  
  seo
`

export const thankYouFields = groq`
  title,
  subtitle,
  description,
  "image": image.asset->url,
  "alt": image.alt,
`
export const thankYouFeedbackFields = groq`
  title,
  subtitle,
  description,
  "image": image.asset->url,
  "alt": image.alt,
`
export const zoomInfoUnSubscribeFields = groq`
  title,
  subtitle,
  description,
  "image": image.asset->url,
  "alt": image.alt,
  formId,
  seo,
`
export const yourOpinionMattersFields = groq`
  title,
  subtitle,
  description,
  "image": image.asset->url,
  "alt": image.alt,
  hubspotformid,
`
export const legalnoticeFields = groq`
  title,
  description,
  "image": image.asset->url,
  "alt": image.alt,
  seo,
`

export const luggagePageFields = groq`
  title,
  description,
  "image": image.asset->url,
  "alt": image.alt,
  hubspotformid,
  seo,
`
export const hrLandscapeFields = `
title,
subtitle,
description,
"image": image.asset->url,
"alt": image.alt,
hubspotformid,
seo,
`
export const euPayTransparencyFields = `
  heroTitle,
  content,
  contactEmail,
  zapierEvent,
  "imageUrl": heroImage.asset->url,
  "imageAlt": heroImage.alt,
  seo
`
//webinars fields
export const webinarFields = groq`
  _id,
  title,
  "slug": slug.current,
  webinarType,
  date_and_time,
  duration,
  location,
  organizerName,
  organizerEmail,
  "image": image.asset->url,
  "alt": image.alt,
  description,
  content,
  button {
    ${button}
  },
  hubspotForm {
    showForm,
    title,
    description,
    formId
  },
  "speakers": speaker[]->{
    _id,
    title,
    jobTitle ,
    content,
    "image": image.asset->url,
    "alt": image.alt,
     button {${button}},
  },
  seo,
  "thumbnailImage": thumbnailImage.asset->url,
`

export const pastWebinarPageFields = groq`
_id,
title,
pastWebinars[]{
  webinar->{${webinarFields}},
  buttonTitle
},
itemsPerPage,
sidebarWebinars {
  title,
  upcomingEventsAndWebinars[]->{${webinarFields}},
},
seo
`

export const pastEventsPageFields = groq`
_id,
title,
pastEvents[]{
'webinar':event->{${webinarFields}},
  buttonTitle
},
itemsPerPage,
sidebarWebinars {
  title,
  upcomingEventsAndWebinars[]->{${webinarFields}},
},
seo

`

export const webinarLandingPageFields = groq`
  _id,
  title,
  date_and_time,
  featuredWebinars {
    featuredWebinar->{${webinarFields}},
    buttonTitle
  },
  upcomingWebinarsSection[] {
    webinar->{${webinarFields}},
    buttonTitle
  },
  pastWebinarsOnDemandSection {
    title,
    pastWebinarsOnDemand[] {
      webinar->{${webinarFields}},
      buttonTitle
    }
  },
  pastEventsInPersonSection {
    title,
    pastEventsInPerson[] {
      webinar->{${webinarFields}},
      buttonTitle
    }
  },
  sidebarWebinars {
    pastWebinarsOnDemandSidebar {
      title,
      pastWebinarsOnDemand[]->{${webinarFields}},
      button { ${button} }
    },
    pastEventsInPersonSidebar {
      title,
      pastEventsInPerson[]->{${webinarFields}},
      button { ${button} }
    }
  },
  seo
`

// Optimized insights queries for specific use cases
export const insightsBlogFields = groq`
  _id,
  _type,
  shared{
    blogLandingPage{${blogLandingPageField}},
    sidebarMenu
  },
  consulting{
    blogLandingPage{${blogLandingPageField}},
    sidebarMenu
  },
  outsourcing{
    blogLandingPage{${blogLandingPageField}},
    sidebarMenu
  }
`

export const insightsWebinarFields = groq`
  _id,
  _type,
  date_and_time,
  shared{
    webinar{${webinarLandingPageFields}},
    sidebarMenu
  },
  consulting{
    webinar{${webinarLandingPageFields}},
    sidebarMenu
  },
  outsourcing{
    webinar{${webinarLandingPageFields}},
    sidebarMenu
  }
`

export const insightsResourceLibraryFields = groq`
  _id,
  _type,
  shared{
    resourceLibrary{${ResourceLandingPageField}},
    sidebarMenu
  },
  consulting{
    resourceLibrary{${ResourceLandingPageField}},
    sidebarMenu
  },
  outsourcing{
    resourceLibrary{${ResourceLandingPageField}},
    sidebarMenu
  }
`

export const insightsCustomerStoriesFields = groq`
  _id,
  _type,
  shared{
    customerStories{${customerStoriesFields}},
    someOfOurCustomers{${someOfOurCustomersFields}},
    sidebarMenu
  },
  consulting{
    customerStories{${customerStoriesFields}},
    someOfOurCustomers{${someOfOurCustomersFields}},
    sidebarMenu
  },
  outsourcing{
    customerStories{${customerStoriesFields}},
    someOfOurCustomers{${someOfOurCustomersFields}},
    sidebarMenu
  }
`

// Keep the original for backward compatibility but mark it as deprecated
// WARNING: Use specific insight field queries instead of this generic one
export const insightsFields = groq`
  _id,
  _type,
  _createdAt,
  _updatedAt
`
export const officesFields: string = groq`
  _id,
  _type,
  offices[]->{
    location,
    "slug": slug.current
  },
  _updatedAt,
  seo
`
export const locationFields: string = groq`
  _id,
  _type,
  slug,
  location,
  "image":image.asset->url,
  "alt": image.alt,
  heroImage,
  contactPeople{
    title,
    people[]->{${personQuery}}
  },
  offices,
  about,
  keyClients[]->{${clientsField}},
  productServices,
  publications,
  hasFAQPanel,
  faqSection {
    topTitle,
    questionsItems[] {
      title,
      content,
    }
  },
  accreditations[]{
    "image": asset->url,
    alt
  },
  date,
  _updatedAt,
  seo
`

export const quoteFields = groq`
  _id,
  _updatedAt,
  text,
  author,
  "image": image.asset->url,
  alt,
  button { ${button} }
`
export const quotePanelFields = groq`
  title,
  quote,
  "image": image.asset->url,
  "alt": image.alt,
  customerName,
  customerJobTitle
`

//Category Fields
export const relatedContentFields = groq`
  title,
  service->{
    name,
    "slug": slug.current
  },
  "story": customer_story->{
    "name":customerStory.title,
    "slug": slug.current
  },
  content{
    content,
    attachFile{
      "title":asset->title,
      description,
      "fileUrl": asset->url,
      
    },
    content->{
      title,
      "slug": slug.current
    }
  }
`

//Products Fields V2

export const productFieldsV2 = groq`
  _id,
  svgName,
  name,
  "slug": slug.current,
   heroObject {
   mediaType,
   "image": image.asset->url,
   alt,
   video,
   title,
   description,
  },
  productInformation,
  productSummary,

  hasCampaignPanel,
  campaignPanel {
    cards[] {
      cardName,
      "image": image.asset->url,
      "alt": image.alt,
      title,
      description,
      button {${button}},
    },
  },

  hasRelatedSolutionsAndServicesPanel,
  relatedServiceSolutionPanel {
    solutions {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
         "slug": slug.current,
         productGroup[]->{
          _id,
          "slug": slug.current,
        },
         "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }

        },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    },
    services {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
          "slug": slug.current,
        productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
        }
      },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    }
  },

  hasCustomerStoriesPanel,
  categoryCardCluster {
    cards[] {
      cardName,
      story->{
        ${clientsField},  
      },
    },
    button {
      ${button}, 
    },
  },
 hasMainOverviewPanelVersionOne,
  mainOverViewPanel {
    topTitle,
    panelItems[] {
      
        title,
        content,
      
    }
  },

  hasMainOverviewPanelVersionTwo,
  alternativeOverview {
   "image": image.asset->url,
   alt,
   heading,
   description,
  button{${button}},
  },  
  hasBenefitsPanel,
  benefitsPanel {
    title,
    description,
    benefits[] {
      title,
      description,
      content,
      panelStyle,
    }
  },

hasRelatedContentPanel,
  relatedContentPanel {
    contentItems[] {
      contentType,
      type,
      fileTitle,
      attachFile {
        "title":asset->title,
        "fileUrl": asset->url,  
      },
      blogReference->{
        title,
        "slug": slug.current
      },
      webinarReference->{
        title,
        "slug": slug.current
      }
    }
  },

    hasFAQPanel,
    faqSection {
      topTitle,
      questionsItems[] {
        title,
        content,
      }
    },

  
  ctaPanel{${ctaPanelFields}},
  "productCategory": ProductCategory[]->{
    _id,
    name,
    "slug": slug.current
  },
  productGroup[]->{
  _id,
  name,
  "slug": slug.current,
  },
  seo
`

export const customerStoriesPageFields = groq`
  shared{
    customerStories{${customerStoriesFields}},
    sidebarMenu
  },
  consulting{
    customerStories{${customerStoriesFields}},
    sidebarMenu
  },
  outsourcing{
    customerStories{${customerStoriesFields}},
    sidebarMenu
  },

`
//Group Fields V2

export const groupFieldsV2 = groq`
  _id,
  svgName,
  name,
  "slug": slug.current,
   changeOrder,
  hasProductsPanel,
  productPanel{
  title,
  description,
   products[]->{${productFieldsV2}},
  },

  hasHeroPanel,
  heroObject {
  mediaType,
  "image": image.asset->url,
  alt,
   video,
   title,
   description,
  },

  hasLogoCarouselPanel,
  logoPanel {
    heading,
    clientLogo[]->{${clientsField}},
    button{${button}},
  },

  hasCustomerStoriesPanel,
  categoryCardCluster {
    cards[] {
      cardName,
      story->{
        ${clientsField},  
      },
    },
    button {
      ${button}, 
    },
  },

  hasCampaignPanel,
  campaignPanel {
    cards[] {
      cardName,
      "image": image.asset->url,
      alt,
      title,
      description,
      button {${button}},
    },
  
  },

  hasReviewBannerRavenPanel,
    reviewBannerRavenPanel{
    "image": image.asset->url,
    "alt": image.alt,
    link,
  },
  
  hasFAQPanel,
  faqSection {
    topTitle,
    questionsItems[] {
      title,
      content,
    }
  },
 hasMainOverviewPanelVersionOne,
  mainOverViewPanel {
    topTitle,
    panelItems[] {
      
        title,
        content,
      
    }
  },
    hasBenefitsPanel,
    benefitsPanel {
      title,
      description,
      benefits[] {
        title,
        description,
        content,
        panelStyle,
      }
    },
    hasBenefitsSidePanel,
    benefitsSidePanel {
      "image": image.asset->url,
      alt,
      heading,
      description,
    },
    hasGlobalPanel,
  globalPanel {
    title,
    description,
    "image": image.asset->url,
    button{${button}},
  },
  hasGlobalAndSMBPanel,
  globalSmbPanel[]{
  heading,
  title,
  description,
  "image": image.asset->url,
  button {${button}},
},

hasMessagingPanel,
messagingPanel {
quote
},

hasCustomerQuotePanel,
quotePanel {
  quote,
  "image": image.asset->url,
  "alt": image.alt,
  customerName,
  customerJobTitle,
},
hasHowWeWorkPanel,
howWeWork {
  title,
  description,
  "image": image.asset->url,
  alt,
  bulletPoints,
},
hasKeyFigurePanel,
keyFigurePanel {
    title,
    subtitle,
    graphData,
    keyFigures[] {
      value,
      label
    }
  },
hasSAPPartnerLogoPanel,
sapPartnerPanel[]{
  title,
  description,
  "image": image.asset->url
 },

  hasProductPanelCompressed,
  talentDevelopmentPanel {
    title,
    name,
    description,
    "image": image.asset->url,
    features[]{
      title,
      buttonTitle,
      "products": products->{
        "slug": slug.current,
          productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }
      }
    }
  },

  hasRelatedSolutionsAndServicesPanel,
  relatedServiceSolutionPanel {
    solutions {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
         "slug": slug.current,
         productGroup[]->{
          _id,
          "slug": slug.current,
        },
         "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }

        },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    },
    services {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
          "slug": slug.current,
        productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
        }
      },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    }
  },

  hasSpecialIntegrationPanel,
  specialIntegrationPanel{
   title,
   description,
   button,
  icons[] {
   "image": asset->url
   }
  },

  hasRelatedContentPanel,
  relatedContentPanel {
    contentItems[] {
      contentType,
      type,
      fileTitle,
      attachFile {
        "title":asset->title,
        "fileUrl": asset->url,  
      },
      blogReference->{
        title,
        "slug": slug.current
      },
      webinarReference->{
        title,
        "slug": slug.current
      }
    }
  },

  hasMainOverviewPanelVersionTwo,
  alternativeOverview {
   "image": image.asset->url,
   alt,
   heading,
   description,
  button{${button}},
  },

  hasModulePanel,
  modulePanel {
  title,
  description,
    modules[] {
      title,
      content,
      "image": image.asset->url,
      alt
    }
  },

ctaPanel{${ctaPanelFields}},
panelOrder,
  seo
`
//Category Fields V2
export const categoryFieldsV2 = groq`
 _id,
  svgName,
  name,
  "slug": slug.current,
  changeOrder,
  hasHeroPanel,
  heroObject {
   mediaType,
   "image": image.asset->url,
   alt,
   video,
   title,
   description,
  },
  hasLogoCarouselPanel,
  logoPanel {
    heading,
    clientLogo[]->{${clientsField}},
    button{${button}},
  },
  hasCustomerStoriesPanel,
  categoryCardCluster {
    cards[] {
      cardName,
      story->{
        ${clientsField},  
      },
    },
    button {
      ${button}, 
    },
  },

  hasCampaignPanel,
  campaignPanel {
    cards[] {
      cardName,
      "image": image.asset->url,
      title,
      description,
      button {${button}},
    },
  
  },

 hasProductsPanel,
  productPanel {
    title,
    description,
    productGroups[]->{
       _id,
       svgName,
       name,
       "slug": slug.current,
       groupSummary,
       heroObject {
        mediaType,
        "image": image.asset->url,
        alt,
        video,
        title,
        description,
        content,
       }
     }
   },

  hasReviewBannerRavenPanel,
  reviewBannerRavenPanel{
    "image": image.asset->url,
    "alt": image.alt,
    link,
  },

  hasFAQPanel,
  faqSection {
    topTitle,
    questionsItems[] {
      title,
      content,
    }
  },
  hasMainOverviewPanelVersionOne,
  mainOverViewPanel {
    topTitle,
    panelItems[] {
      
        title,
        content,
      
    }
  },
    hasBenefitsPanel,
  benefitsPanel {
    title,
    description,
    benefits[] {
      title,
      description,
      content,
      panelStyle,
    }
  },
  hasBenefitsSidePanel,
  benefitsSidePanel {
    "image": image.asset->url,
    alt,
    heading,
    description,
  },
  hasGlobalPanel,
  globalPanel {
    title,
    description,
    "image": image.asset->url,
    button{${button}},
  },

  hasGlobalAndSMBPanel,
  globalSmbPanel[]{
  backgroundColor,
  heading,
  title,
  description,
  "image": image.asset->url,
  button {${button}},
  },

  hasMessagingPanel,
  messagingPanel {
  quote
  
  },

  hasCustomerQuotePanel,
  quotePanel {
  quote,
  "image": image.asset->url,
  "alt": image.alt,
  customerName,
  customerJobTitle,
  },
  hasHowWeWorkPanel,
  howWeWork {
    title,
    description,
    "image": image.asset->url,
    alt,
    bulletPoints,
  },
  hasKeyFigurePanel,
  keyFigurePanel {
      title,
      subtitle,
      graphData,
      keyFigures[] {
        value,
        label
      }
  },
hasSAPPartnerLogoPanel,
sapPartnerPanel[]{
  title,
  description,
  "image": image.asset->url,
  alt
},

 hasProductPanelCompressed,
  talentDevelopmentPanel {
    title,
    name,
    description,
    "image": image.asset->url,
    features[]{
      title,
      buttonTitle,
      "products": products->{
        "slug": slug.current,
          productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }
      }
    }
  },
  
    hasRelatedSolutionsAndServicesPanel,
  relatedServiceSolutionPanel {
    solutions {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
         "slug": slug.current,
         productGroup[]->{
          _id,
          "slug": slug.current,
        },
         "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }

        },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    },
    services {
      heading,
      title,
      buttonHeading,
       productGroups-> {
          _id,
          _type,
          "slug": slug.current,
        productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
        }
      },
      items[] {
        title,
        buttonHeading,
        productGroups-> {
          _id,
          _type,
          name,
          "slug": slug.current,
          productGroup[]->{
            _id,
            "slug": slug.current,
          },
          "productCategory": ProductCategory[]->{
            _id,
            "slug": slug.current
          }
        }
      }
    }
  },

  hasSpecialIntegrationPanel,
  specialIntegrationPanel{
   title,
   description,
   button,
  icons[] {
   "image": asset->url,
   alt,
   }
  },
  
  hasRelatedContentPanel,
  relatedContentPanel {
    contentItems[] {
      contentType,
      type,
      fileTitle,
      attachFile {
        "title":asset->title,
        "fileUrl": asset->url,  
      },
      blogReference->{
        title,
        "slug": slug.current
      },
      webinarReference->{
        title,
        "slug": slug.current
      }
    }
  },

  hasMainOverviewPanelVersionTwo,
  alternativeOverview {
   "image": image.asset->url,
   alt,
   heading,
   description,
  button{${button}},
  },

  hasModulePanel,
  modulePanel {
  title,
  description,
    modules[] {
      title,
      content,
      "image": image.asset->url,
      alt
    }
  },

ctaPanel{${ctaPanelFields}},
  panelOrder,
  seo    
`

export const sponsorFields = groq`
  "logoUrl": logo.asset->url,
  "logoAlt": logo.alt,
  "quote": quote{${quoteFields}},
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  name,
  title,
  description,
  button{${button}},
  optional{
    videoPanel{
      "video": video,
      videoText{
        title,
        text
      },
    },
    teamZalaris{
      teamZalarisTitle,
      team[]{
        "imageUrl": image.asset->url,
        alt,
        title,
        location,
        button{${button}},
      }
    },
    keyFigures[]{
      svgName,
      title,
      lead
    }
  },
  seo
`

export const sponsorshipsFields = groq`
  _id,
  name,
  slug,
  sponsors[coalesce(@->.__i18n_lang, @->.language) == ^.language]->{${sponsorFields}},
  ctaPanel{${ctaPanelFields}},
  description,
  name,
  title,
  seo
`

//Investor Relation Fields

export const fileFields = groq`
"_id": asset->_id,
"title": asset->title,
"url": asset->url
`

export const announcementFields = groq`
title,
date,
"slug": slug.current,
mainContent,
shortDescription
`

export const investorRelationFields = groq`
_id,
  title,
  name,
  slug,
  heroObject {
    title,
    description,
    button{${button}},
    image,
    "alt": image.alt,
    upcomingEvents {
      title,
      event->{
        name,
        date,
      },
      button{${button}},
    },
    events[]->{
        name,
        date,
      }, 
  },
  announcementSection {
    title,
    announcements []->{${announcementFields}},
    button{${button}},
  },
  investorPresentation {
    title,
    videoButton{${button}},
    button{${button}},
    cards[] {
      title,
      description,
      report {${fileFields}},
      button{${button}},
    }, 
  },
  sidebarMenu,
  seo,
`

export const generalArticleFields = groq`
  leftColumn{
      heading,
      "imageUrl":image.asset->url,
      alt,
      content,
      hasHubspotForm,
      hubSpotForm{
          buttonTitle,
          title,
          formId
      }
    },
    rightColumn{
      relatedArticles[]->{
        title
      }
    },
    seo
`

export const shareHolderCenterFields = groq`
    _id,
    _type,
    name,
    slug,
    title,
    primaryInsiders{
      externalLink
    },
    generalMeetings{${generalArticleFields}},
    dividends{${generalArticleFields}},
    analystCoverage{${generalArticleFields}},
    shareRegisterAndAdvisors{${generalArticleFields}},
    sidebarMenu,
    seo
`

export const ir_contactFields = groq`
  name,
  slug,
  title,
  heading,
  subHeading,
  description,
  topText,
  bottomText,
  formId,
  image
`

export const investorsFields = groq`
slug,
  investorsRelation{${investorRelationFields}},
  announcements{
    name,
    slug,
    itemsPerPage,
    title,
    people[]->{${personQuery}},
    seo
  },
  irContact{
    heading,
    subHeading,
    description,
    topText,
    bottomText,
    formId,
    "image": image.asset->url,
    alt,
    seo
  },
  shareHolderCenter{${shareHolderCenterFields}},
  ir_contact{${ir_contactFields}},
  

`

// board and management shareholding fileds

export const boardManagementShareFields = groq`
  id,
  title,
  slug,
  pageType,
  tableGroups[] {
    tableTitle,
    lastUpdated,
    tableHeaders,
    shareholders[] {
      shareholderName,
      position,
      shares,
      shareOption,
      rsus,
    },
    majorShareholders[] {
      rank,
      investor,
      stake,
      holding,
      type
    },
    shareOwnBy
  },
  seo
`

//Sustainability Fields

export const sustainabilityModuleFields = groq`
  _id,
  title,
  "slug": slug.current,
  "image": image.asset->url,
  "alt": image.alt,
   productSummary,
    content,
   cta-> {${ctaFields}},
  seo,
`

export const sustainabilityFields = groq`
  _id,
  title,
  "slug": slug.current,
  heroObject {
    title,
    "image": image.asset->url,
    "alt": image.alt,
    content,
    button{${button}},
  },
  subSustainability[]->{
   _id,
    title,
    "slug": slug.current,
    image,
    alt,
    productSummary,
    content,
  },
  seo,
`

export const managementTeamFields = groq`
  title,
  teams[]{
    title,
    people[]->{${personQuery}}
  },
  seo
`
const boardOfDirectorsFields = groq`
  title,
  people[]->{${personQuery}},
  seo
`

const commonTemplateFields = groq`
  leftColumn{
    title,
    "image": image.asset->url,
    alt,
    description,
    content,
  },
  seo
`

//why invest in zalaris fiels

export const whyInvestInZalarisFields = groq`
    title,
    content,
    formId,
    "image": image.asset->url,
    alt,
    seo
`

export const getInTouchFields = groq`
    title,
    description,
    formId,
    "image": image.asset->url,
    "alt": image.alt,
    seo
`
export const newsletterFields = groq`
    title,
    description,
    formId,
    "image": image.asset->url,
    "alt": image.alt,
    seo
`

export const corporateGovernanceFields = groq`
  managementTeam{${managementTeamFields}},
  boardOfDirectors{${boardOfDirectorsFields}},
  investorRelationPolicy{${commonTemplateFields}},
  corporateGovernancePolicy{${commonTemplateFields}},
  nominationCommittee{${commonTemplateFields}},
  articlesAndAssociationsForZalarisASA{${commonTemplateFields}},
  whistleblowingChannel{${commonTemplateFields}},
  sidebarMenu
`

//Alliances and Partner Fields
export const alliancesPartnersFields = groq`
  _id,
  title,
  description,
  "slug": slug.current,
  partnerArray[]{
    title,
    description,
    "image": image.asset->url,
    "alt": image.alt
  },
  seo
`
//company Overview Fields
export const companyOverviewFields = groq`
  _id,
  title,
  description,
  "slug": slug.current,
  title,
 "image":image.asset->url,
 "alt":image.alt,
 
  content,
  button{${button}},
  missionValue{
    "image":image.asset->url,
    "alt":image.alt,
    heading,
    "slug": slug.current,
    content
  },
  missionValuePanel[]{
    svgName,
    "image":image.asset->url,
    "alt":image.alt,
    title,
    "description": description,
  },
  topLevelPanel[]{${topLevelPanelFields}},
  privacyPolicy{${commonTemplateFields}},
  seo,
  sidebarMenu
`

export const landingPageHeroFields = groq`
  heading,
  subheading,
  button1,
  button2,
  "backgroundVideoUrl": backgroundVideo.asset->url,
  "overlayImageUrl": overlayImage.asset->url,
  "alt": overlayImage.alt,
`
export const outsourcingLandingPageFields = groq`
  hero{${landingPageHeroFields}},
  description,

   logoPanel {
    heading,
    clientLogo[]->{${clientsField}},
    button{${button}},
  },

  

  productsServicesPanel {
    heading,
    cards[]{
      title,
      description,
      button{${button}},
    }
  },

  peopleHubPanel{
    bannerCta{${bannerCtaFields}},
  },
  
  customerStories{
    featured->{${clientsField}},
    items[]->{${clientsField}}
  },
  

  bottomText{
    topText,
    bottomText{
      text, 
      linkPage1, 
      "slugPage1": slugPage1.current,
       linkPage2, 
      "slugPage2": slugPage2.current
    }
  },
  hasKeyNumberPanel,
  keyNumberPanel {
    heading,
    numbers[] {
      value,
      label
    }
  },
  hasResourcesPanel,
  resourcesPanelLanding {
    heading,
    resources[]-> {
      title,
      description,
      "slug": slug.current,
      "type": _type,
      "image": image.asset->url,
      "alt": image.alt,
      "image1": heroImage.asset->url,
      "alt1": heroImage.alt
    }
  },

  hasReviewBannerRavenPanel,
  reviewBannerRavenPanel{
    "image": image.asset->url,
    "alt": image.alt,
    link,
  },

  hasIndustryBadgesPanel,
  industryBadgesPanel{
    title,
    badges[]{
      "image": image.asset->url,
      "alt": image.alt
    }
  },

  hasAwardPanel,
  awardPanel {
    title,
    awards[] {
      title,
      description,
      "icon": icon.asset->url
    }
  },

  ctaPanel{${ctaPanelFields}},
  seo
`
export const mainLandingPageFields = groq`
  hero{${landingPageHeroFields}},
  description,
  logoPanel {
    heading,
    clientLogo[]->{${clientsField}},
    button{${button}},
  },
  businessAreasPanelAbout {
    heading,
    leftBox {
      heading,
     content,
     'image':image.asset->url,
      button {${button}},
    },
    rightBox {
      heading,
      content,
      'image':  image.asset->url,
      button {${button}},
    },
  },
  distributionPanel[]{${topLevelPanelFields}},
  investorPresentation { 
    title,
    videoButton{${button}},
    button{${button}},
    cards[]{
      title,
      description,
      report {${fileFields}},
      button{${button}},
    }
   },
   customerStories{
    featured->{${clientsField}},
    items[]->{${clientsField}}
  },

  hasResourcesPanel,
  resourcesPanelLanding {
    heading,
    resources[]-> {
      title,
      description,
      "slug": slug.current,
      "type": _type,
      "image": image.asset->url,
      "image1": heroImage.asset->url,
    }
  },
  hasKeyNumberPanel,
  keyNumberPanel {
    heading,
    numbers[] {
      value,
      label
    }
  },

  hasMessagingPanel,
  messagingPanel{
    'image': image.asset->url,
    heading,
    content,
    button{${button}},
    position
  },
  hasIndustryBadgesPanel,
  industryBadgesPanel{
    title,
    badges[]{
      "image": image.asset->url,
      "alt": image.alt
    }
  },
  hasAwardPanel,
  awardPanel {
    title,
    awards[] {
      title,
      description,
      "icon": icon.asset->url
    }
  },
  hasCertificatePanel,
  certificatePanel {
    title,
    certificates[] {
      title,
      description,
      "image": image.asset->url
    }
  },

  hasQuotePanel,
  quote{
  ${quoteFields}
  },
  ctaPanel{${ctaPanelFields}},
  seo
`

export const consultingLandingPageFields = groq`
  hero{${landingPageHeroFields}},
  description,

  hasKeyNumberPanel,
  keyNumberPanel {
    heading,
    numbers[] {
      value,
      label
    }
  },

   productsServicesPanel {
    heading,
    cards[]{
      title,
      description,
      button{${button}},
    }
  },

   campaignPanel {
    cards[] {
      cardName,
      "image": image.asset->url,
      alt,
      title,
      description,
      button {${button}},
    },
  },

  customerStories{
    featured->{${clientsField}},
    items[]->{${clientsField}}
  },
  selectedCustomers[]->{${clientsField}},

  hasResourcesPanel,
  resourcesPanelLanding {
    heading,
    resources[]-> {
      title,
      description,
      "slug": slug.current,
      "type": _type,
      "image": image.asset->url,
      "alt": image.alt,
      "image1": heroImage.asset->url,
      "alt1": heroImage.alt
    }
  },

  hasReviewBannerRavenPanel,
  reviewBannerRavenPanel{
    "image": image.asset->url,
    "alt": image.alt,
    link,
  },

  hasIndustryBadgesPanel,
  industryBadgesPanel{
    title,
    badges[]{
      "image": image.asset->url,
      "alt": image.alt
    }
  },

   hasAwardPanel,
  awardPanel {
    title,
    awards[] {
      title,
      description,
      "icon": icon.asset->url
    }
  },
  hasCertificatePanel,
  certificatePanel {
    title,
    certificates[] {
      title,
      description,
      "image": image.asset->url,
      alt
    }
  },

  bottomText{
    topText,
    bottomText{
      text, 
      linkPage1, 
      "slugPage1": slugPage1.current,
       linkPage2, 
      "slugPage2": slugPage2.current
    }
  },
  ctaPanel{${ctaPanelFields}},
  seo
`

const visibility = groq`
  mainLandingPage,
  consultingLandingPage,
  outsourcingLandingPage
`

export const sharedLandingPageFields = groq`
  news{
    visibility{${visibility}},
    featured->{${newsFields}},
    items[]->{${newsFields}}
  },
  quote{
    visibility{${visibility}},
    ${quoteFields}
  },

  newsVisibility{
    visibility{${visibility}},
  },
  sponsorshipsPanel{
    visibility{${visibility}},
    sponsors[]->{${sponsorFields}},
    careerPanel{${careerCtaFields}},
  },
  seo
`

export const landingPageFields = groq`
  _id,
  _type,
  outsourcing{${outsourcingLandingPageFields}},
  main{${mainLandingPageFields}},
  consulting{${consultingLandingPageFields}},
  shared{${sharedLandingPageFields}},
  seo
`

export const modulePanelFields = groq`
  title,
  description,
  modules[]{
    title,
    content,
    "image": image.asset->url,
    alt
  }
`
export const videoPanelFields = groq`
  background,
  title,
  description,
  "videoUrl": videoUrl,
  caption,
  rippleOnHover
`

export const videoPanelBlockFields = groq`
  ${videoPanelFields}
`

export const modelCardsBlockFields = groq`
  background,
  ringImage,
  title,
  includeAnimation,
  cards[]{
    _key,
    icon,
    title,
    description
  }
`
export const zalarisModelBlockFields = groq`
  background,
  title,
  mainDescription,
  personImage,
  includeAnimation,
  cards[]{
    _key,
    title,
    description,
    theme
  }
`
export const differentiatorsBlockFields = groq`
  anchorId,
  className,
  theme,
  background,
  heading,
  includeAnimation,
  cards[]{
    _key,
    icon,
    title,
    description
  }
`
const problemStatementBlockFields = groq`
  background,
  heading,
  subheading,
  cards[]{
    _key,
    image,
    description
  }
`
const builderButtonFields = groq`
  _key,
  label,
  href,
  style,
  isExternal,
  openPopup,
  popup{
    title,
    description,
    type,
    hubspotFormId,
      embedUrl,
      image,
      thankYouMessage,
      thankYouBehavior,
      thankYouRedirectUrl,
      thankYouDownloadUrl
    }
  `

export const impactMetricsBlockFields = groq`
  anchorId,
  className,
  includeAnimation,
  eyebrow,
  heading,
  subheading,
  media,
  cards[]{
    _key,
    value,
    suffix,
    badge,
    title,
    description,
    background
  },
  buttons[]{${builderButtonFields}}
`

export const keyNumberPanelBlockFields = groq`
  anchorId,
  className,
  includeAnimation,
  heading,
  subheading,
  cards[]{
    _key,
    label,
    value,
    suffix,
    description
  }
`

export const circularProgressBlockFields = groq`
  anchorId,
  className,
  includeAnimation,
  heading,
  subheading,
  cards[]{
    _key,
    value,
    suffix,
    title,
    description,
    progress
  }
`

export const orbitSnapBlockFields = groq`
  anchorId,
  className,
  includeAnimation,
  heading,
  subheading,
  items[]{
    _key,
    label,
    title,
    description
  }
`

export const testimonialSliderBlockFields = groq`
  anchorId,
  className,
  includeAnimation,
  heading,
  slides[]{
    _key,
    quote,
    name,
    title,
    company,
    companylogo
  }
`

export const jumboCtaPanelFields = groq`
  anchorId,
  className,
  includeAnimation,
  theme,
  heading,
  subheading,
  image,
  formId,
`

export const simpleCtaPanelFields = groq`
  title,
  description,
  buttons[]{${builderButtonFields}},
  cta{
    label,
    url,
    openInNewTab
  },
  variant,
  background
`
export const statsPanelFields = groq`
  title,
  items[]{
    "icon": icon.asset->url,
    statFigure,
    title,
    description
  }
`
export const jumboCtaFields = groq`
  title,
  description,
  formId,
  "image": image.asset->url,
  "alt": alt,
  "alt": image.alt,
  cta{
    label,
    url,
    openInNewTab
  }
`
export const benefitsPanelFields = groq`
  title,
  description,
  benefits[] {
    title,
    description,
    "icon": icon.asset->url,
    "alt": icon.alt,
    panelStyle
  }
`

export const keyNumbersPanelFields = groq`
  heading,
  numbers[] {
    value,
    label
  }
`

export const twoColumnPanelFields = groq`
  title,
  content,
  ctatext,
  ctaurl,
  "image": {
    "url": image.asset->url,
    "alt": image.alt
  }
`

export const whoWeServePageFields = groq`
  hero{${landingPageHeroFields}},
  description,

  hasBenefitsPanel,
  benefitsPanel {
    title,
    description,
    benefits[] {
      title,
      description,
      content,
      panelStyle,
    }
  },

  hasMessagingPanel,
  messagingPanel{
    'image': image.asset->url,
    'alt': image.alt,
    heading,
    content,
    button{${button}},
    position
  },
  hasIndustryStoryPanels,
  industryStoryPanels[]{${topLevelPanelFields}},

  hasResourcesPanel,
  resourcesPanelLanding {
    heading,
    resources[]-> {
      title,
      description,
      "slug": slug.current,
      "type": _type,
      "image": image.asset->url,
      "image1": heroImage.asset->url,
    }
  },
 

  hasQuotePanel,
  quote{
  ${quoteFields}
  },

  hasMessagingPanel1,
  messagingPanel1{
    'image': image.asset->url,
    heading,
    content,
    button{${button}},
    position
  },

   wantToKnowMore{
    topText,
    bottomText{
      text, 
      linkPage1, 
      "slugPage1": slugPage1.current,
      linkPage2, 
      "slugPage2": slugPage2.current
    }
  },
  ctaPanel{${ctaPanelFields}},
  seo
`

export const industryPageFields = groq`
 _id,
  name,
  "slug": slug.current,
  hasHeroPanel,
  heroObject {
   mediaType,
   "image": image.asset->url,
    alt,
   video,
   title,
   description,
  },
  hasLogoCarouselPanel,
  logoPanel {
    heading,
    clientLogo[]->{${clientsField}},
    button{${button}},
  },
   hasMessagingPanel,
  messagingPanel{
    'image': image.asset->url,
    'alt': image.alt,
    heading,
    content,
    button{${button}},
    position
  },
  hasBenefitsPanelIndustryPage,
  benefitsPanelIndustryPanel {
    heading,
    subHeading,
    panel[]{
      "image": image.asset->url, 
      alt,
      heading,
      subHeading
    }
  },

  hasProductPanelCompressed,
  talentDevelopmentPanel {
    title,
    name,
    description,
    "image": image.asset->url,
    alt,
    features[]{
      title,
      buttonTitle,
      "products": products->{
        "slug": slug.current,
          productGroup[]->{
          _id,
          "slug": slug.current,
        },
        "productCategory": ProductCategory[]->{
          _id,
          "slug": slug.current
        }
      }
    }
  },

   hasIndustryStoryPanel,
  industryStoryPanel[]{${topLevelPanelFields}},

  hasResourcesPanel,
  resourcesPanelLanding {
    heading,
    resources[]-> {
      title,
      description,
      "slug": slug.current,
      "type": _type,
      "image": image.asset->url,
      "alt": image.alt,
      "image1": heroImage.asset->url,
      "alt1": heroImage.alt
    }
  },
 

  hasQuotePanel,
  quote{
    ${quoteFields}
  },

  ctaPanel{${ctaPanelFields}},
  seo    
`

export const reportPresentationFields = groq`
  _id,
  title,
  description,
  "slug": slug.current,

  years[] {
    yearTitle,
    quarters[] {
      quarterName,

      // Report (file)
      "report": {
        "_id": report.asset->_id,
        "url": report.asset->url,
        // surface original filename + optional manual title
        "asset": report.asset->{ originalFilename },
        // keep a single flat title as a convenience (optional)
        "title": coalesce(report.title, report.asset->originalFilename)
      },

      // Presentation (file)
      "presentation": {
        "_id": presentation.asset->_id,
        "url": presentation.asset->url,
        "asset": presentation.asset->{ originalFilename },
        "title": coalesce(presentation.title, presentation.asset->originalFilename)
      },

      // External link
      externalLink { title, linkUrl },

      // Random files
      "randomFiles": randomFiles[] {
        "_id": asset->_id,
        "url": asset->url,
        "asset": asset->{ originalFilename },
        "title": coalesce(title, asset->originalFilename)
      },
    }
  },

  financialCalendar {
    title,
    upcomingEvent,
    events[] { eventTitle, event[] },
    seo
  },

  downloadReport {
    title,
    upcomingEvent,
    eventTitle,
    downloadFiles[] { title, linkUrl },
    seo
  },

  seo,
  sidebarMenu
`

// our policies field

export const ourPoliciesFields = groq`
    _id,
    _type,
    name,
    slug,
    title,
    privacyPolicy{${generalArticleFields}},
    informationSecurityPolicy{${generalArticleFields}},
    qualityPolicy{${generalArticleFields}},
    codeOfConduct{${generalArticleFields}},
    theNorwegianTransparencyAct{${generalArticleFields}},
    sidebarMenu
`

const heroBlockFields = groq`
    background,
    eyebrow,
    heading,
    subheading,
    description,
    textAlign,
    fullHeight,
    backgroundImage,
    hubspotFormId,
    rightColumnMedia{
        mediaType,
        videoUrl,
        image
    },
    buttons[]{${builderButtonFields}},
    badgeList[]{
        _key,
        label,
        icon
    }
`

const richTextBlockFields = groq`
    background,
    eyebrow,
    heading,
    layout,
    body
`

const mediaTextBlockFields = groq`
    layout,
    eyebrow,
    heading,
    body,
    buttons[]{${builderButtonFields}},
    media{
        image,
        caption,
        videoUrl
    },
    highlights[]{
        _key,
        label,
        value
    }
`
const mediaFeatureBlockFields = groq`
    background,
    theme,
    eyebrow,
    heading,
    body,
    media{
        mediaType,
        image,
        videoUrl
    },
    patternImage,
    popup{
      title,
      description,
      hubspotFormId,
      youtubeUrl,
      image
    },
    cta{
      label
    }
`
const mediaSplitBlockFields = groq`
    background,
    theme,
    layout,
    eyebrow,
    heading,
    body,
    buttons[]{${builderButtonFields}},
    media{
        mediaType,
        image,
        videoUrl
    }
`

const ctaBannerBlockFields = groq`
    background,
    kicker,
    heading,
    body,
    textColor,
    buttons[]{${builderButtonFields}}
`

const logoGridBlockFields = groq`
    heading,
    description,
    columns,
    outerBackground,
    innerBackground,
    sectionClassName,
    customerStoryLogos[]->{${clientsField}},
`

const infoBannerBlockFields = groq`
    theme,
    text,
    subtext
`

const benefitsBlockFields = groq`
    background,
    eyebrow,
    heading,
    description,
    illustration,
    benefits[]{
        _key,
        title,
        description
    }
`

const resourceCardsBlockFields = groq`
    background,
    eyebrow,
    heading,
    description,
    cards[]{
        _key,
        badge,
        title,
        description,
        thumbnail,
        ctaLabel,
        ctaLink,
        isExternal
    }
`

const dualBenefitsBlockFields = groq`
    background,
    columns[]{
        _key,
        badge,
        icon,
        title,
        description,
        thumbnail,
        benefits
    }
`

const logoPairBlockFields = groq`
    background,
    logos[]{
        _key,
        image,
        alt
    }
`

const floatingAvatarsBlockFields = groq`
    background,
    heading,
    subheading,
    buttons[]{${builderButtonFields}},
    avatars[]{
        _key,
        image
    }
`
const newHeroBlockFields = groq`
    background,
    theme,
    accentHeading,
    heading,
    body,
    image,
    buttons[]{${builderButtonFields}},
    stats[] {
        _key,
        icon,
        label,
        description
    }
`
const heroPanelBlockFields = groq`
    background,
    theme,
    heading,
    body,
    backgroundImage,
    buttons[]{${builderButtonFields}},
    media {
        mediaType,
        image,
        videoUrl
    }
`
const tabbedPanelBlockFields = groq`
    heading,
    background,
    backgroundImage,
    tabs[]{
        _key,
        label,
        title,
        body,
        bullets,
        buttons[]{${builderButtonFields}},
        media {
            mediaType,
            image,
            videoUrl
        }
    }
`
const circularTabsBlockFields = groq`
    heading,
    subheading,
    background,
    tabs[]{
        _key,
        label,
        title,
        body,
        image
    }
`
const differentiatorsMediaBlockFields = groq`
    heading,
    background,
    backgroundImage,
    media {
        mediaType,
        image,
        videoUrl
    },
    cards[]{
        _key,
        icon,
        iconHover,
        title,
        body,
        background,
        hoverBackground
    }
`
const customerVoiceCarouselBlockFields = groq`
    heading,
    background,
    backgroundImage,
    slides[]{
        _key,
        logo,
        title,
        description,
        stats[]{
            _key,
            value,
            label
        },
        storyLink{
            label,
            url,
            openInNewTab
        },
        media{
            mediaType,
            image,
            videoUrl
        }
    }
`
const whoWeServeScrollBlockFields = groq`
    heading,
    background,
    backgroundImage,
    cards[]{
        _key,
        icon,
        image,
        title,
        tag,
        link{
            label,
            url,
            openInNewTab
        }
    }
`
const integrationNewBlockFields = groq`
    heading,
    description,
    background,
    backgroundImage,
    buttons[]{${builderButtonFields}},
    media{
        mediaType,
        image,
        videoUrl
    }
`
const downloadCtaBlockFields = groq`
    background,
    theme,
    accentHeading,
    heading,
    body,
    image,
    buttons[]{${builderButtonFields}}
`
const simpleTitleCardBlockFields = groq`
    background,
    heading,
    description,
    cards[]{
        _key,
        icon,
        title,
        description
    }
`
const industryBadgesBlockFields = groq`
    background,
    title,
    badges[]{
        _key,
        "image": image.asset->url,
        alt
    }
`

export const dynamicPageFields = groq`
    _id,
    title,
    description,
    slug,
    language,
    seo,
    builder[]{
        _key,
        _type,
        anchorId,
        className,
        includeAnimation,
        ...select(
            _type == "heroBlock" => { ${heroBlockFields} },
            _type == "richTextBlock" => { ${richTextBlockFields} },
            _type == "mediaTextBlock" => { ${mediaTextBlockFields} },
            _type == "mediaFeatureBlock" => { ${mediaFeatureBlockFields} },
            _type == "mediaSplitBlock" => { ${mediaSplitBlockFields} },
            _type == "videoPanelBlock" => { ${videoPanelBlockFields} },
            _type == "ctaBannerBlock" => { ${ctaBannerBlockFields} },
            _type == "logoGridBlock" => { ${logoGridBlockFields} },
            _type == "infoBannerBlock" => { ${infoBannerBlockFields} },
            _type == "benefitsBlock" => { ${benefitsBlockFields} },
            _type == "resourceCardsBlock" => { ${resourceCardsBlockFields} },
            _type == "dualBenefitsBlock" => { ${dualBenefitsBlockFields} },
            _type == "logoPairBlock" => { ${logoPairBlockFields} },
            _type == "floatingAvatarsBlock" => { ${floatingAvatarsBlockFields} },
            _type == "simpleCtaPanel" => { ${simpleCtaPanelFields} },
            _type == "downloadCtaBlock" => { ${downloadCtaBlockFields} },
            _type == "newHeroBlock" => { ${newHeroBlockFields} },
            _type == "heroPanelBlock" => { ${heroPanelBlockFields} },
            _type == "tabbedPanelBlock" => { ${tabbedPanelBlockFields} },
            _type == "circularTabs" => { ${circularTabsBlockFields} },
            _type == "modelCardsBlock" => { ${modelCardsBlockFields} },
            _type == "zalarisModelBlock" => { ${zalarisModelBlockFields} },
            _type == "differentiatorsBlock" => { ${differentiatorsBlockFields} },
            _type == "differentiatorsMediaBlock" => { ${differentiatorsMediaBlockFields} },
            _type == "customerVoiceCarouselBlock" => { ${customerVoiceCarouselBlockFields} },
            _type == "whoWeServeScrollBlock" => { ${whoWeServeScrollBlockFields} },
            _type == "integrationNewBlock" => { ${integrationNewBlockFields} },
            _type == "industryBadgesBlock" => { ${industryBadgesBlockFields} },
            _type == "impactMetricsBlock" => { ${impactMetricsBlockFields} },
            _type == "keyNumberPanelBlock" => { ${keyNumberPanelBlockFields} },
            _type == "circularProgressBlock" => { ${circularProgressBlockFields} },
            _type == "testimonialSliderBlock" => { ${testimonialSliderBlockFields} },
            _type == "orbitSnapBlock" => { ${orbitSnapBlockFields} },
            _type == "jumboCtaPanel" => { ${jumboCtaPanelFields} },
            _type == "problemStatementBlock" => { ${problemStatementBlockFields} },
            _type == "simpleTitleCardBlock" => { ${simpleTitleCardBlockFields} }
        )
    }
`
