import { defineType } from 'sanity'
import { Image, Language, Seo, Wysiwyg } from '../fields'

export default defineType({
  name: 'legalnotice',
  title: 'Legal Notice Page',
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
      validation: (Rule) => Rule.required(),
    },
    Wysiwyg('description', 'Description'),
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
        title: `${title || 'Legal Notice'} (${lang})`,
        media: logo,
      }
    },
  },
})
