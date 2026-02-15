import { defineType } from 'sanity'

import { Seo, Wysiwyg, Image, Language } from '../fields'
export default defineType({
  name: 'newsletter',
  title: 'Newsletter',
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
      name: 'title',
      title: 'Title',
      type: 'string',
    },

    Wysiwyg('description', 'Description'),
    {
      name: 'formId',
      title: 'Form Id',
      type: 'string',
    },

    Image(),

    Seo(),
  ],
  preview: {
    select: {
      title: 'title',
      logo: 'image',
      locale: 'language',
    },
    prepare: ({ title, logo, locale }) => {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale
      return {
        title: `${title || 'Newsletter'} (${lang})`,
        media: logo,
      }
    },
  },
})
