import { defineType } from 'sanity'

import { Seo, Wysiwyg, Image, Language } from '../fields'
export default defineType({
  name: 'getInTouch',
  title: 'Get In Touch',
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
      locale: 'language',
      title: 'title',
      logo: 'image',
    },
    prepare: ({ title, logo, locale }) => {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return {
        title: title + ' (' + lang + ')',
        media: logo,
      }
    },
  },
})
