import CtaPanel from 'schemas/fields/ctaPanel'
import BenefitsPanel from 'schemas/resources/BenefitsPanel'
import messagingPanelLanding from 'schemas/resources/messagingPanelLanding'
import resourcePanelLanding from 'schemas/resources/resourcePanelLanding'
import { Boolean, Button, Description, Image, Language, Seo, TopLevelPanel } from '../fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'

export default {
  name: 'whoWeServe',
  title: 'Who We Serve',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    {
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'text' },
        { name: 'subheading', title: 'Subheading', type: 'text' },
        Button('button1'),
        Button('button2'),
        {
          name: 'backgroundVideo',
          title: 'Background Video',
          type: 'file',
        },
        Image('overlayImage'),
      ],
    },
    Description(),

    Boolean('hasBenefitsPanel'),
    BenefitsPanel(),

    Boolean('hasMessagingPanel'),
    messagingPanelLanding('messagingPanel'),

    Boolean('hasIndustryStoryPanels'),
    TopLevelPanel('industryStoryPanels'),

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

    Boolean('hasMessagingPanel1'),
    messagingPanelLanding('messagingPanel1'),

    {
      name: 'wantToKnowMore',
      title: 'Want to know more',
      type: 'object',
      fields: [
        {
          name: 'topText',
          title: 'Top Text',
          type: 'text',
        },
        {
          name: 'bottomText',
          title: 'Bottom Text',
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Text',
              type: 'text',
            },
            {
              name: 'linkPage1',
              title: 'Link Page 1',
              type: 'string',
            },
            {
              name: 'slugPage1',
              title: 'Slug Page 1',
              type: 'slug',
              options: {
                isUnique: isUniqueWithinLanguageAt('wantToKnowMore.bottomText.slugPage1'),
              },
            },
            {
              name: 'linkPage2',
              title: 'Link Page 2',
              type: 'string',
            },
            {
              name: 'slugPage2',
              title: 'Slug Page 2',
              type: 'slug',
              options: {
                isUnique: isUniqueWithinLanguageAt('wantToKnowMore.bottomText.slugPage2'),
              },
            },
          ],
        },
      ],
      options: {
        collapsible: true,
        collapsed: false,
      },
    },
    CtaPanel(),
    Seo(),
  ],

  preview: {
    select: {
      locale: 'language',
    },
    prepare({ locale }: { locale?: string }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const languageName = localeNames[locale || ''] || locale || 'Unknown'
      return {
        title: `Who We Serve Landing Page (${languageName})`,
      }
    },
  },
}
