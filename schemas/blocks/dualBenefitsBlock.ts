import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'dualBenefitsBlock',
  title: 'Dual Benefits Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
    defineField({
      name: 'columns',
      title: 'Columns',
      type: 'array',
      description: 'Provide one entry per highlight column. Typically two columns.',
      of: [
        defineArrayMember({
          name: 'column',
          title: 'Column',
          type: 'object',
          fields: [
            defineField({
              name: 'badge',
              title: 'Text Badge',
              type: 'string',
            }),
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
              rows: 4,
            }),
            Image('thumbnail'),
            defineField({
              name: 'benefits',
              title: 'Benefits',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'block',
                  styles: [{ title: 'Normal', value: 'normal' }],
                  lists: [],
                  marks: {
                    decorators: [{ title: 'Bold', value: 'strong' }],
                    annotations: [],
                  },
                }),
              ],
              validation: (Rule) => Rule.min(1),
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: {
      first: 'columns.0.title',
      second: 'columns.1.title',
    },
    prepare({ first, second }) {
      return {
        title: 'Dual Benefits',
        subtitle: [first, second].filter(Boolean).join(' • '),
      }
    },
  },
})
