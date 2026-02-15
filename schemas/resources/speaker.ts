import { defineField, defineType } from 'sanity'
import { Button, Image, Language, Wysiwyg } from '../fields'

export default defineType({
  name: 'speaker',
  title: 'Speaker',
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
      name: 'jobTitle',
      title: 'Job Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    Image(),
    Wysiwyg('content', 'Content'),
    Button('button'),
  ],
  preview: {
    select: {
      title: 'title',
      language: 'language',
      media: 'image',
      locale: 'language',
    },
    prepare({ title, locale, media }) {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: title,
        subtitle: `${name} (${localeNames[locale as keyof typeof localeNames] || locale})`,
        media,
      }
    },
  },
})
