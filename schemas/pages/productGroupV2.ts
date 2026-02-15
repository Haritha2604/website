import { defineField, defineType } from 'sanity'
import groupLogoList from 'schemas/list/groupList'
import alternativeOverview from 'schemas/resources/alternativeOverview'
import BenefitsPanel from 'schemas/resources/BenefitsPanel'
import benefitsSidePanel from 'schemas/resources/benefitsSidePanel'
import campaignPanel from 'schemas/resources/campaignPanel'
import categoryCardCluster from 'schemas/resources/categoryCardCluster'
import faqSection from 'schemas/resources/faqSection'
import globalPanel from 'schemas/resources/globalPanel'
import globalSmbPanel from 'schemas/resources/globalSmbPanel'
import heroPanel from 'schemas/resources/heroPanel'
import howWeWork from 'schemas/resources/howWeWork'
import keyFigurePanel from 'schemas/resources/keyFigurePanel'
import mainOverViewPanel from 'schemas/resources/mainOverViewPanel'
import messagingPanel from 'schemas/resources/messagingPanel'
import quotePanel from 'schemas/resources/quotePanel'
import RelatedContentPanel from 'schemas/resources/relatedContentPanel'
import RelatedServiceSolutionPanel from 'schemas/resources/RelatedServiceSolutionPanel'
import ReviewBannerRavenPanel from 'schemas/resources/reviewBannerRavenPanel'
import SapPartnerPanel from 'schemas/resources/SapPartnerPanel'
import specialIntegrationPanel from 'schemas/resources/specialIntegrationPanel'
import TalentDevelopmentPanel from 'schemas/resources/TalentDevelopmentPanel'

import { Boolean, Button, Language, ReferenceArrays, Seo, Slug, Wysiwyg } from '../fields'
import CtaPanel from '../fields/ctaPanel'

export default defineType({
  name: 'productGroupV2',
  title: 'Product Group',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    ReferenceArrays(
      'ProductCategory',
      'productCategoryV2',
      0,
      null,
      false,
      false,
      ({ document }) => ({
        filter: 'language == $lang',
        params: {
          lang: document?.language,
        },
      }),
    ),
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
    }),
    defineField({
      name: 'svgName',
      title: 'Choose SVG',
      type: 'string',
      options: {
        list: groupLogoList,
      },
    }),
    Slug('name', (input: string) => input.replaceAll(' ', '-').toLowerCase()),
    Wysiwyg('groupSummary', 'Group Summary Shown on Category page'),

    Boolean('hasHeroPanel'),
    heroPanel(),
    Boolean('hasLogoCarouselPanel'),
    defineField({
      name: 'logoPanel',
      title: 'Logo Panel',
      type: 'object',
      hidden: ({ document }) => !document?.hasLogoCarouselPanel,
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
        }),
        ReferenceArrays('clientLogo', 'client', 0, null, false, false, ({ document }) => ({
          filter: 'language == $lang',
          params: {
            lang: document?.language,
          },
        })),
        Button('button'),
      ],
    }),
    defineField({
      name: 'panelOrder',
      title: '🎯 Panel Order (Drag to Reorder)',
      type: 'array',
      description: 'Drag to change the order of panels. Only enabled panels will show.',
      of: [
        {
          type: 'string',
          options: {
            list: [
              {
                title: ' 📊 Main Overview Panel V1',
                value: 'mainOverviewPanelV1',
              },
              {
                title: '📋 Main Overview Panel V2',
                value: 'mainOverviewPanelV2',
              },
              {
                title: '⭐ Benefits Panel',
                value: 'benefitsPanel',
              },
              {
                title: 'Benefits Side Panel',
                value: 'benefitsSidePanel',
              },
              {
                title: ' 🔢 Key Figure Panel',
                value: 'keyFigurePanel',
              },
              {
                title: '🧩 Product Panel Compressed',
                value: 'talentDevelopmentPanel',
              },

              {
                title: '📦 Products Panel',
                value: 'productsPanel',
              },
              { title: '🗂️ Module Panel', value: 'modulePanel' },

              {
                title: '🎯 Campaign Panel',
                value: 'campaignPanel',
              },
              {
                title: ' 🔗 Related Solutions & Services Panel',
                value: 'relatedSolutionsServicesPanel',
              },

              {
                title: '💬 Messaging Panel',
                value: 'messagingPanel',
              },
              {
                title: '🗨️ Customer Quote Panel',
                value: 'customerQuotePanel',
              },
              {
                title: ' 📖 Customer Stories Panel',
                value: 'customerStoriesPanel',
              },

              {
                title: '📚 Related Content Panel',
                value: 'relatedContentPanel',
              },
              {
                title: '🪶 Review Banner Raven Panel',
                value: 'reviewBannerRavenPanel',
              },

              { title: '❓ FAQ Panel', value: 'faqPanel' },
              { title: '🌍 Global Panel', value: 'globalPanel' },
              {
                title: '🏢 Global & SMB Panel',
                value: 'globalSmbPanel',
              },
              {
                title: '🔌 Special Integration Panel',
                value: 'specialIntegrationPanel',
              },
              {
                title: '🤝 SAP Partner Panel',
                value: 'sapPartnerPanel',
              },
              {
                title: '🛠️ How We Work Panel',
                value: 'howWeWorkPanel',
              },
            ],
          },
        },
      ],
    }),

    Boolean('hasMainOverviewPanelVersionOne'),
    mainOverViewPanel(),

    Boolean('hasMainOverviewPanelVersionTwo'),
    alternativeOverview(),

    Boolean('hasBenefitsPanel'),
    BenefitsPanel(),

    Boolean('hasBenefitsSidePanel'),
    benefitsSidePanel(),

    Boolean('hasKeyFigurePanel'),
    keyFigurePanel(),

    Boolean('hasProductPanelCompressed'),
    TalentDevelopmentPanel(),

    Boolean('hasProductsPanel'),
    defineField({
      name: 'productPanel',
      title: 'Products Panel',
      type: 'object',
      hidden: ({ document }) => !document?.hasProductsPanel,
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'string',
        }),
        defineField({
          name: 'products',
          title: 'Products',
          type: 'array',

          of: [
            {
              type: 'reference',
              to: [{ type: 'productV2' }],
              options: {
                filter: ({ document }: { document: any }) => ({
                  filter: 'language == $lang',
                  params: {
                    lang: document?.language,
                  },
                }),
              },
            },
          ],
        }),
      ],
    }),

    Boolean('hasModulePanel'),
    defineField({
      name: 'modulePanel',
      title: 'Module Panel',
      type: 'object',
      hidden: ({ document }) => !document?.hasModulePanel,
      description:
        'Choose one either Product Panel or Module Panel.Page will break if you keep open both',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'string',
        }),
        defineField({
          name: 'modules',
          title: 'Modules',
          type: 'array',
          of: [
            defineField({
              type: 'object',
              name: 'moduleItem',
              title: 'Module Item',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                }),
                Wysiwyg('content', 'Content'),
                defineField({
                  name: 'image',
                  title: 'Image',
                  type: 'image',
                }),
                defineField({
                  name: 'alt',
                  title: 'Alternative text',
                  type: 'string',
                  description: 'Important for SEO and accessibility.',
                }),
              ],
            }),
          ],
        }),
      ],
    }),

    Boolean('hasCampaignPanel'),
    campaignPanel(),

    Boolean('hasRelatedSolutionsAndServicesPanel'),
    RelatedServiceSolutionPanel(),

    defineField({
      name: 'changeOrder',
      title: 'Change Order',
      type: 'string',
      options: {
        list: [
          {
            title: 'Messaging Panel / Customer Quote Panel First',
            value: 'quotePanelFirst',
          },
          {
            title: 'Customer Stories Panel First',
            value: 'customerStoriesPanelFirst',
          },
        ],
      },
      description:
        'Select which panel should appear first on the frontend ? Messaging Panel/Customer Quote Panel or Customer Stories Panel.',
    }),

    Boolean('hasMessagingPanel'),
    messagingPanel(),

    Boolean('hasCustomerQuotePanel'),
    quotePanel(),

    Boolean('hasCustomerStoriesPanel'),
    categoryCardCluster(),

    Boolean('hasRelatedContentPanel'),
    RelatedContentPanel(),

    Boolean('hasReviewBannerRavenPanel'),
    ReviewBannerRavenPanel(),

    Boolean('hasFAQPanel'),
    faqSection(),

    Boolean('hasGlobalPanel'),
    globalPanel(),

    Boolean('hasGlobalAndSMBPanel'),
    globalSmbPanel(),

    Boolean('hasSpecialIntegrationPanel'),
    specialIntegrationPanel(),

    Boolean('hasSAPPartnerLogoPanel'),
    SapPartnerPanel(),

    Boolean('hasHowWeWorkPanel'),
    howWeWork(),

    CtaPanel(),
    Seo(),
  ],

  preview: {
    select: {
      name: 'name',
      locale: 'language',
      subtitle: 'ProductCategory.0.name',
      logo: 'heroObject.image',
    },
    prepare: ({ name, subtitle, logo, locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${name} (${localeNames[locale as keyof typeof localeNames] || locale})`,
        subtitle: subtitle,
        media: logo,
      }
    },
  },
})
