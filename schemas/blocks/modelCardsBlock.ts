import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import { anchorField, includeAnimationField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'modelCardsBlock',
  title: 'Model Cards Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description: 'CSS background value (solid colour or gradient). Leave empty for default.',
    }),
    defineField({
      name: 'ringImage',
      title: 'Ring image (top-right overlay)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'title',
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
      validation: (Rule) => Rule.min(1).max(6),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Model cards',
        subtitle: `${count || 0} card${count === 1 ? '' : 's'}`,
      }
    },
  },
})
