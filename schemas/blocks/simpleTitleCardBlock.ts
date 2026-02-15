import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'simpleTitleCardBlock',
  title: 'Simple Title Card Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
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
      rows: 3,
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'card',
          title: 'Card',
          type: 'object',
          fields: [
            Image('icon'),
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
              rows: 2,
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Simple title card block',
        subtitle: count ? `${count} cards` : undefined,
      }
    },
  },
})
