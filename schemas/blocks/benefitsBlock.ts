import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'benefitsBlock',
  title: 'Benefits Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    Image('illustration'),
    defineField({
      name: 'benefits',
      title: 'Benefits',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'benefit',
          title: 'Benefit',
          type: 'object',
          fields: [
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
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1).max(8),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'benefits.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Benefits block',
        subtitle: count ? `${count} benefits` : undefined,
      }
    },
  },
})
