import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
  anchorField,
  buttonsField,
  includeAnimationField,
  classNameField,
} from './shared/baseFields'

export default defineType({
  name: 'impactMetricsBlock',
  title: 'Impact Metrics Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    Image('media'),
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'string',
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
            defineField({
              name: 'value',
              title: 'Value',
              type: 'number',
              description: 'Number to animate toward (e.g., 40).',
            }),
            defineField({
              name: 'suffix',
              title: 'Suffix',
              type: 'string',
              description: 'Text after the number (e.g., %).',
              initialValue: '%',
            }),
            defineField({
              name: 'badge',
              title: 'Badge',
              type: 'string',
              description: 'Short chip text (e.g., Faster time to value).',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
            }),
            defineField({
              name: 'background',
              title: 'Card background',
              type: 'string',
              description: 'CSS background or color token for this card.',
            }),
          ],
        }),
      ],
      validation: (Rule) =>
        Rule.required().min(3).max(3).error('Exactly three cards are expected.'),
    }),
    buttonsField,
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Impact metrics',
        subtitle: `${count || 0} cards`,
      }
    },
  },
})
