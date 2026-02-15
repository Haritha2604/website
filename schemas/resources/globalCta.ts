import { defineField, defineType } from 'sanity'
import { Language } from 'schemas/fields'
export default defineType({
  name: 'globalCta',
  title: 'Global CTA',
  type: 'document',
  fields: [
    Language(),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'formId',
      title: 'HubSpot Form ID',
      type: 'string',
      description: 'Paste the HubSpot formId for this locale',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Image Alt',
      type: 'string',
    }),
  ],
  preview: {
    select: { title: 'title', media: 'image', locale: 'locale' },
    prepare({ title, media, locale }) {
      return {
        title,
        subtitle: `GlobalCta • ${locale?.toUpperCase() || '—'}`,
        media,
      }
    },
  },
})
