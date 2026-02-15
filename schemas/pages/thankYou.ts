import { defineType } from 'sanity'
import { Wysiwyg, Image, Language } from '../fields'

export default defineType({
  name: 'thankYou',
  title: 'Thank You Page',
  type: 'document',
  fields: [
    Language(),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    Wysiwyg('description', 'Description'),
    Image(),
  ],
  preview: {
    select: { locale: 'language', logo: 'image' },
    prepare({ locale, logo }: { locale?: string; logo?: string }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return { title: `Thank You Page (${lang})`, media: logo }
    },
  },
})
