import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'blogTags',
  title: 'Blog Tags',
  type: 'document',
  fields: [
    defineField({
      name: 'tagName',
      title: 'Tag Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'tagName',
        maxLength: 200,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '_').slice(0, 200),
      },
    }),
  ],
})
