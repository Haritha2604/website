import { defineField, defineType } from 'sanity'

import heroPanel from 'schemas/resources/heroPanel'
import messagingPanelLanding from 'schemas/resources/messagingPanelLanding'
import resourcePanelLanding from 'schemas/resources/resourcePanelLanding'
import TalentDevelopmentPanel from 'schemas/resources/TalentDevelopmentPanel'
import { Boolean, Button, Language, ReferenceArrays, Seo, Slug, TopLevelPanel } from '../fields'
import CtaPanel from '../fields/ctaPanel'

export default defineType({
  name: 'industryPage',
  title: 'Industry Page',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    defineField({
      name: 'name',
      title: 'Industry Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    Slug('name', (input: string) => 'who-we-serve/' + input.replaceAll(' ', '-').toLowerCase()),
    Boolean('hasHeroPanel'),
    heroPanel(),

    Boolean('hasLogoCarouselPanel'),
    defineField({
      name: 'logoPanel',
      title: 'Logo Carousel Panel',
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

    Boolean('hasMessagingPanel'),
    messagingPanelLanding('messagingPanel'),

    Boolean('hasBenefitsPanelIndustryPage'),

    {
      name: 'benefitsPanelIndustryPanel',
      title: 'Benefits Panel Industry Page',
      type: 'object',
      hidden: ({ document }) => !document?.hasBenefitsPanelIndustryPage,
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'subHeading', title: 'Subheading', type: 'string' },

        {
          name: 'panel',
          title: 'Panels',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'image',
                  title: 'Image',
                  type: 'image',
                },
                {
                  name: 'alt',
                  type: 'string',
                  title: 'Alternative text',
                  description: 'Important for SEO and accessibility.',
                },
                {
                  name: 'heading',
                  title: 'Heading',
                  type: 'string',
                },
                {
                  name: 'subHeading',
                  title: 'Subheading',
                  type: 'string',
                },
              ],
            },
          ],
        },
      ],
    },

    Boolean('hasProductPanelCompressed'),
    TalentDevelopmentPanel(),

    Boolean('hasIndustryStoryPanel'),
    TopLevelPanel('industryStoryPanel'),

    Boolean('hasResourcesPanel'),
    resourcePanelLanding(),

    Boolean('hasQuotePanel'),
    {
      name: 'quote',
      title: 'Quote',
      type: 'object',
      hidden: ({ document }: { document: any }) => !document?.hasQuotePanel,
      fields: [
        { name: 'text', title: 'Text', type: 'text' },
        { name: 'author', title: 'Author', type: 'string' },
      ],
    },

    CtaPanel(),
    Seo(),
  ],

  preview: {
    select: {
      name: 'name',
      locale: 'language',
      image: 'heroObject.image',
    },
    prepare({ name, locale, image }) {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${name} (${localeNames[locale as keyof typeof localeNames] || locale})`,
        media: image,
      }
    },
  },
})
