import { defineField, defineType } from 'sanity'
import { Language } from 'schemas/fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'

export default defineType({
  name: 'resourceCategory',
  title: 'Resource Category',
  type: 'document',
  fields: [
    Language(),
    defineField({
      name: 'name',
      title: 'Category Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 200,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
        isUnique: isUniqueWithinLanguageAt('slug'),
      },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      language: 'language',
    },
    prepare({ title, language }) {
      const subtitles = [language && `[${language.toUpperCase()}]`].filter(Boolean)

      return { title, subtitle: subtitles.join(' ') }
    },
  },
})
