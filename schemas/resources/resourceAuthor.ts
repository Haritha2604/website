import { defineField, defineType } from 'sanity'
import { Button, Image, Language, Wysiwyg } from '../fields'

export default defineType({
  name: 'resourceAuthor',
  title: 'Resource Author',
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
      const lang = language
      return {
        title: title,
        subtitle: lang,
        media,
      }
    },
  },
})
