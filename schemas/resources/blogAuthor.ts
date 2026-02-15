import { defineField, defineType } from 'sanity'
import { Button, Image, Language, Wysiwyg } from '../fields'

export default defineType({
  name: 'blogAuthor',
  title: 'Blog Author',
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
    Button('buttonLinkedin'),
    Button('buttonArticles'),
  ],
  preview: {
    select: {
      title: 'title',
      language: 'language',
      media: 'image',
    },
    prepare({ title, language, media }) {
      const localeNames = { en: 'English', de: 'German', pl: 'Polish' }
      const localizedLanguage = language ? localeNames[language as keyof typeof localeNames] : null

      return {
        title: title || 'Untitled Author',
        subtitle: localizedLanguage || '',
        media,
      }
    },
  },
})
