import { defineField, defineType } from 'sanity'
import { Image, Seo } from '../fields'

export default defineType({
  name: 'hrLandscape',
  title: 'HR Landscape (Questionnaire Page)',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    Image(),
    Seo(),
  ],
  preview: {
    prepare() {
      return {
        title: 'HR Landscape (Questionnaire Page)',
      }
    },
  },
})
