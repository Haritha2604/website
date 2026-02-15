import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'logoPairBlock',
  title: 'Logo Pair Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
    defineField({
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'logo',
          fields: [
            Image('image'),
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      first: 'logos.0.image.asset.originalFilename',
      second: 'logos.1.image.asset.originalFilename',
    },
    prepare({ first, second }) {
      return {
        title: 'Logo Pair',
        subtitle: [first, second].filter(Boolean).join(' • '),
      }
    },
  },
})
