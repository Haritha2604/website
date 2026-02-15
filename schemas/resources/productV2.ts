import { defineField, defineType } from 'sanity'
import CtaPanel from 'schemas/fields/ctaPanel'
import productList from 'schemas/list/productList'
import campaignPanel from 'schemas/resources/campaignPanel'
import categoryCardCluster from 'schemas/resources/categoryCardCluster'
import mainOverViewPanel from 'schemas/resources/mainOverViewPanel'
import RelatedContentPanel from 'schemas/resources/relatedContentPanel'
import RelatedServiceSolutionPanel from 'schemas/resources/RelatedServiceSolutionPanel'

import { Boolean, Language, Name, ReferenceArrays, Seo, Slug, Wysiwyg } from '../fields'
import alternativeOverview from './alternativeOverview'
import BenefitsPanel from './BenefitsPanel'
import faqSection from './faqSection'

export default defineType({
  name: 'productV2',
  title: 'Product',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    Name(),
    ReferenceArrays(
      'productGroup',
      'productGroupV2',
      1,
      1,
      false,
      false,
      ({ document }) => ({
        filter: 'language == $lang',
        params: {
          lang: document?.language,
        },
      }),
      false,
      true,
    ),
    ReferenceArrays(
      'ProductCategory',
      'productCategoryV2',
      1,
      1,
      false,
      false,
      ({ document }) => ({
        filter: 'language == $lang',
        params: {
          lang: document?.language,
        },
      }),
      false,
      true,
    ),
    defineField({
      name: 'svgName',
      title: 'Choose SVG',
      type: 'string',
      options: {
        list: productList,
      },
    }),
    Slug('name', (input: string) => input.replaceAll(' ', '-').toLowerCase()),

    defineField({
      name: 'heroObject',
      title: 'Hero Panel',
      type: 'object',

      fields: [
        {
          title: 'Media Type',
          name: 'mediaType',
          type: 'string',
          description: 'What we want to show in hero panel image of video?',
          options: {
            list: [
              { title: 'Image', value: 'image' },
              { title: 'Video', value: 'video' },
            ],
            layout: 'radio',
          },
          initialValue: 'image',
        },
        {
          title: 'image',
          name: 'image',
          type: 'image',
          description:
            'Must be there.Product panels: 513w x 311h. Nearest standard aspect ratio: 5:3. Upload: 1080 x 720 pixels',
        },
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for SEO and accessibility.',
        },
        {
          title: 'Video',
          name: 'video',
          type: 'url',
          description: 'URL of the video from youtube .',
          validation: (Rule) => Rule.uri({ allowRelative: true }).optional(),
        },
        { title: 'Title', name: 'title', type: 'string' },
        { title: 'Description', name: 'description', type: 'string' },
      ],
    }),

    Boolean('hasMainOverviewPanelVersionOne'),
    mainOverViewPanel(),

    Boolean('hasMainOverviewPanelVersionTwo'),
    alternativeOverview(),

    Boolean('hasBenefitsPanel'),
    BenefitsPanel(),

    Wysiwyg('productSummary', 'Product Summary Shown on group page'),

    Wysiwyg('productInformation', 'Full product information'),

    Boolean('hasCampaignPanel'),
    campaignPanel(),

    Boolean('hasRelatedSolutionsAndServicesPanel'),
    RelatedServiceSolutionPanel(),

    Boolean('hasCustomerStoriesPanel'),
    categoryCardCluster(),

    Boolean('hasRelatedContentPanel'),
    RelatedContentPanel(),

    Boolean('hasFAQPanel'),
    faqSection(),

    CtaPanel(),

    Seo(),
  ],

  preview: {
    select: {
      name: 'name',
      subtitle: 'productGroup.0.name',
      subtitle1: 'ProductCategory.0.name', // Assuming name is a property of the referenced product
      image: 'heroObject.image',
      locale: 'language',
    },
    prepare: ({ name, subtitle, image, subtitle1, locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${name} (${localeNames[locale as keyof typeof localeNames] || locale || 'en'})`,
        subtitle: `${subtitle} , ${subtitle1}`,
        media: image,
      }
    },
  },
})
