import { defineField, defineType } from 'sanity'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'richTextBlock',
  title: 'Rich Text Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      name: 'layout',
      title: 'Width',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Narrow', value: 'narrow' },
          { title: 'Full width', value: 'full' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'default',
    }),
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
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
      validation: (Rule) => Rule.required(),
    }),
    backgroundColorField,
  ],
  preview: {
    select: {
      title: 'heading',
    },
    prepare({ title }) {
      return {
        title: title || 'Rich text',
      }
    },
  },
})
