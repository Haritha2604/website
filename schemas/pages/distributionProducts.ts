import { defineType } from 'sanity'

import { Description, Image, Language, Seo, TopLevelPanel, Wysiwyg } from '../fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'

export default defineType({
  name: 'distributionProducts',
  title: 'Distribution & Products',
  type: 'document',
  groups: [
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: () => 'Distribution & Products',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        isUnique: isUniqueWithinLanguageAt('distributionProducts.slug'),
      },
    },
    Description(),
    Image('image'),
    Wysiwyg('content', 'Content'),
    TopLevelPanel(),

    Seo(),
  ],
  preview: {
    select: {
      locale: 'language',
    },
    prepare: ({ locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${'Distribution & Products'} (${localeNames[locale as keyof typeof localeNames] || locale})`,
      }
    },
  },
})
