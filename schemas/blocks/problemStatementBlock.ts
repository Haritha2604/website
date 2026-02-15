import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
  anchorField,
  backgroundColorField,
  classNameField,
  includeAnimationField,
} from './shared/baseFields'

export default defineType({
  name: 'problemStatementBlock',
  title: 'Problem Statement Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    backgroundColorField,
    includeAnimationField,
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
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
            Image('image'),

            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Problem statement',
        subtitle: `${count || 0} cards`,
      }
    },
  },
})
