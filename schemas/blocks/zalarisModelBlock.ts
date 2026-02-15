import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import { anchorField, classNameField, includeAnimationField, themeField } from './shared/baseFields'

export default defineType({
  name: 'zalarisModelBlock',
  title: 'Zalaris model',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description:
        'CSS background value (solid colour or gradient). Leave empty to use the default soft gradient.',
    }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    Image('personImage'),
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
            defineField({
              ...themeField,
              initialValue: 'light',
            }),
          ],
        }),
      ],
      validation: (Rule) =>
        Rule.required().min(3).max(3).error('Provide exactly three cards for this layout.'),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Zalaris model',
        subtitle: `${count || 0} card${count === 1 ? '' : 's'}`,
      }
    },
  },
})
