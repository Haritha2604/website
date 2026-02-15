import { defineType } from 'sanity'
import { Wysiwyg, Image, Language } from '../fields'

export default defineType({
  name: 'youropinionisimportant',
  title: 'Your Opinion is Important Page',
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
    {
      name: 'hubspotformid',
      title: 'HubSpot Form ID',
      type: 'string',
      description: 'HubSpot downlaod form ID. Default: "23341b73-c304-42e0-936e-e4a27336b6df"',
      initialValue: '23341b73-c304-42e0-936e-e4a27336b6df',
    },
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
        title: `Your Opinion is Important Page (${lang})`,
        media: logo,
      }
    },
  },
})
