import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import { anchorField, includeAnimationField, classNameField, themeField } from './shared/baseFields'

export default defineType({
  name: 'differentiatorsBlock',
  title: 'Differentiators Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      ...themeField,
      initialValue: 'dark',
      description: 'Choose dark (navy) or light (pale blue) background.',
    }),
    defineField({
      name: 'background',
      title: 'Custom background',
      type: 'string',
      description: 'Optional override. CSS background value (e.g. solid colour or gradient).',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(3).max(6),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Differentiators',
        subtitle: `${count || 0} card${count === 1 ? '' : 's'}`,
      }
    },
  },
})
