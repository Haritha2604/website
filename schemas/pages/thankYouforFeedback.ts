import { defineType } from 'sanity'
import { Wysiwyg, Image, Language } from '../fields'

export default defineType({
  name: 'thankYouforfeedback',
  title: 'Thank You for Feedback Page',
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
      const lang = localeNames[locale || ''] || locale
      return {
        title: `Thank You for Feedback Page (${lang})`,
        media: logo,
      }
    },
  },
})
