import { defineArrayMember, defineField, defineType } from 'sanity'

import { anchorField, includeAnimationField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'circularProgressBlock',
  title: 'Circular Progress Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'suffix',
              title: 'Suffix',
              type: 'string',
              description: 'Text after the number (e.g., %, +, mo).',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'string',
            }),
            defineField({
              name: 'progress',
              title: 'Progress',
              type: 'number',
              description:
                'Percent of the circular stroke to fill (0-100). Defaults to value when suffix is %.',
              validation: (Rule) => Rule.min(0).max(100),
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1).max(6),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Circular progress',
        subtitle: `${count || 0} items`,
      }
    },
  },
})
