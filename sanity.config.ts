/**
 * This config is used to set up Sanity Studio that's mounted on the `/pages/studio/[[...index]].tsx` route
 */

import { assist } from '@sanity/assist'
import { documentInternationalization } from '@sanity/document-internationalization'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, DRAFT_MODE_ROUTE, projectId } from 'lib/sanity.api'
import { menusPlugin, menusStructure } from 'plugins/menus'
import { presentationResolve } from 'plugins/presentationResolve'
import React from 'react'
import { defineConfig, ScheduleAction, ScheduledBadge } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'
import { media } from 'sanity-plugin-media'
import { singletonTools } from 'sanity-plugin-singleton-tools'
import dynamicPageBlocks from 'schemas/blocks'
import GridType from 'schemas/fields/editor/gridType'
import navigation_v2 from 'schemas/navigation_v2'
import alliancesPartners from 'schemas/pages/AlliancesPartners'
import boardManagementShare from 'schemas/pages/boardManagementShare'
import companyOverview from 'schemas/pages/companyOverview'
import corporateGovernance from 'schemas/pages/corporateGovernance'
import debtFinancing from 'schemas/pages/debtFinancing'
import departmentsType from 'schemas/pages/departments'
import distributionProducts from 'schemas/pages/distributionProducts'
import dynamicPage from 'schemas/pages/dynamicPage'
import euPayTransparencySurvey from 'schemas/pages/euPayTransparencySurvey'
import getInTouch from 'schemas/pages/getInTouch'
import hrLandscape from 'schemas/pages/hrLandscape'
import industryPage from 'schemas/pages/industryPage'
import insights from 'schemas/pages/insights'
import investors from 'schemas/pages/investors'
import landingPage from 'schemas/pages/landingPage'
import legalnotice from 'schemas/pages/legalnotice'
import listingPages from 'schemas/pages/listingPages'
import locationType from 'schemas/pages/location'
import luggageTag from 'schemas/pages/luggageTag'
import newsletter from 'schemas/pages/newsletter'
import offices from 'schemas/pages/offices'
import pastEvents from 'schemas/pages/pastEvents'
import pastWebinars from 'schemas/pages/pastWebinars'
import policies from 'schemas/pages/policies'
import productCategoryV2 from 'schemas/pages/productCategoryV2'
import productGroupV2 from 'schemas/pages/productGroupV2'
import redirects from 'schemas/pages/redirects'
import reportPresentation from 'schemas/pages/reportPresentation'
import someOurCustomer from 'schemas/pages/someOurCustomer'
import sustainability from 'schemas/pages/sustainability'
import sustainabilityModule from 'schemas/pages/sustainabilityModule'
import thankYou from 'schemas/pages/thankYou'
import thankYouforFeedback from 'schemas/pages/thankYouforFeedback'
import webinar from 'schemas/pages/webinar'
import whoWeServe from 'schemas/pages/whoWeServe'
import whyInvestInZalaris from 'schemas/pages/whyInvestInZalaris'
import youropinionisimportant from 'schemas/pages/youropinionisimportant'
import zoomInfoUnSubscribe from 'schemas/pages/zoominfounsubscribed'
import blogType from 'schemas/resources/blog'
import blogAuthor from 'schemas/resources/blogAuthor'
import blogCategory from 'schemas/resources/blogCategory'
import blogTags from 'schemas/resources/blogTags'
import cisionNews from 'schemas/resources/cisionNews'
import clientsType from 'schemas/resources/clients'
import cta from 'schemas/resources/cta'
import ctaCollection from 'schemas/resources/ctaCollection'
import customGlobalCta from 'schemas/resources/customGlobalCta'
import departmentType from 'schemas/resources/department'
import esgCard from 'schemas/resources/esgCard'
import event from 'schemas/resources/event'
import globalCta from 'schemas/resources/globalCta'
import glossary from 'schemas/resources/glossary'
import glossaryLandingPage from 'schemas/resources/glossaryLandingPage'
import glossaryLetterPage from 'schemas/resources/glossaryLetterPage'
import linkLeadText from 'schemas/resources/linkLeadText'
import personType from 'schemas/resources/person'
import productV2 from 'schemas/resources/productV2'
import resource from 'schemas/resources/resource'
import resourceAuthor from 'schemas/resources/resourceAuthor'
import resourceCategory from 'schemas/resources/resourceCategory '
import sector from 'schemas/resources/sector'
import speaker from 'schemas/resources/speaker'
import sponsor from 'schemas/resources/sponsor'
import sponsorship from 'schemas/resources/sponsorship'
const title = process.env.NEXT_PUBLIC_SANITY_PROJECT_TITLE || 'Zalaris'

// Custom icon component using your favicon
const FaviconIcon = () =>
  React.createElement('img', {
    src: '/favicon/favicon-32x32.png',
    alt: 'Zalaris',
    style: { width: 20, height: 20 },
  })

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title,
  icon: FaviconIcon,
  schema: {
    types: [
      globalCta,
      customGlobalCta,
      personType,
      cisionNews,
      landingPage,
      dynamicPage,
      navigation_v2,
      departmentType,
      departmentsType,
      locationType,
      clientsType,
      productCategoryV2,
      productGroupV2,
      productV2,
      sector,
      someOurCustomer,
      ctaCollection,
      blogType,
      linkLeadText,
      sponsorship,
      offices,
      event,
      sustainability,
      sustainabilityModule,
      esgCard,
      insights,
      corporateGovernance,
      listingPages,
      investors,
      cta,
      sponsor,
      companyOverview,
      distributionProducts,
      alliancesPartners,
      webinar,
      pastWebinars,
      pastEvents,
      speaker,
      reportPresentation,
      boardManagementShare,
      policies,
      blogCategory,
      blogAuthor,
      blogTags,
      GridType,
      resource,
      resourceCategory,
      resourceAuthor,
      whoWeServe,
      industryPage,
      whyInvestInZalaris,
      getInTouch,
      newsletter,
      debtFinancing,
      redirects,
      thankYou,
      thankYouforFeedback,
      zoomInfoUnSubscribe,
      youropinionisimportant,
      legalnotice,
      hrLandscape,
      luggageTag,
      euPayTransparencySurvey,
      glossaryLandingPage,
      glossaryLetterPage,
      glossary,
      ...dynamicPageBlocks,
    ],
  },
  // Prevent new document creation for singleton pages
  document: {
    actions: (prev, context) => {
      const filteredActions =
        context.schemaType === 'policies'
          ? prev.filter((action) => action.action !== 'duplicate' && action.action !== 'delete')
          : prev

      if (context.schemaType !== 'blog') {
        return filteredActions.filter((action) => action !== ScheduleAction)
      }

      const hasScheduleAction = filteredActions.includes(ScheduleAction)

      return hasScheduleAction ? filteredActions : [...filteredActions, ScheduleAction]
    },
    badges: (prev, context) => {
      if (context.schemaType !== 'blog') {
        return prev.filter((badge) => badge !== ScheduledBadge)
      }

      const hasScheduledBadge = prev.includes(ScheduledBadge)

      return hasScheduledBadge ? prev : [...prev, ScheduledBadge]
    },
  },
  scheduledPublishing: {
    enabled: true,
  },
  plugins: [
    singletonTools(),
    assist({
      translate: {
        document: {
          languageField: 'language',
        },
      },
    }),
    structureTool({
      structure: menusStructure(),
      // `defaultDocumentNode` is responsible for adding a "Preview" tab to the document pane
      // defaultDocumentNode: previewDocumentNode(), // Disabled to remove Preview tab
    }),
    presentationTool({
      resolve: presentationResolve,
      previewUrl: {
        origin: typeof location === 'undefined' ? 'http://localhost:3000' : location.origin,
        preview: '/',
        draftMode: {
          enable: DRAFT_MODE_ROUTE,
          disable: '/api/disable-draft',
        },
      },
    }),
    // Configures the global "new document" button, and document actions, to suit the Settings document singleton
    menusPlugin({ type: navigation_v2.name }),
    menusPlugin({ type: landingPage.name }),
    // Add an image asset source for Unsplash
    unsplashImageAsset(),
    media(),
    // Vision lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: apiVersion }),
    // Document internationalization plugin
    documentInternationalization({
      supportedLanguages: [
        { id: 'en', title: 'English' },
        { id: 'de', title: 'German' },
        { id: 'pl', title: 'Polish' },
      ],
      schemaTypes: [
        'industryPage',
        'sustainabilityModule',
        'productCategoryV2',
        'productGroupV2',
        'productV2',
        'blog',
        'blogAuthor',
        'sponsor',
        'webinar',
        'resource',
        'resourceAuthor',
        'client',
        'speaker',
        'glossary',
        'glossaryLandingPage',
        'glossaryLetterPage',
        'dynamicPage',
      ],
    }),
  ],
})
