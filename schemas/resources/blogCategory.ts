import { defineField, defineType } from 'sanity'
import { Language } from 'schemas/fields'

export default defineType({
  name: 'blogCategory',
  title: 'Blog Category',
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
      },
    }),
    defineField({
      name: 'blogCategorySilo',
      title: 'Blog SILO Category',
      type: 'string',
      description: 'Where should this category land?',
      validation: (Rule) => Rule.required().error('Blog SILO Category is required'),
      options: {
        list: [
          { title: 'Managed Services', value: 'managed-services' },
          { title: 'Consulting', value: 'consulting' },
          { title: 'Branding', value: 'branding' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'branding',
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
