import { defineField, defineType } from 'sanity'

import {
  anchorField,
  buttonsField,
  backgroundColorField,
  classNameField,
} from './shared/baseFields'

export default defineType({
  name: 'ctaBannerBlock',
  title: 'Call-to-action Banner',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      name: 'kicker',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    backgroundColorField,
    defineField({
      name: 'textColor',
      title: 'Text colour',
      type: 'string',
      options: {
        list: [
          { title: 'Dark', value: 'dark' },
          { title: 'Light', value: 'light' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'light',
    }),
    buttonsField,
  ],
  preview: {
    select: {
      title: 'heading',
    },
    prepare({ title }) {
      return {
        title: title || 'CTA banner',
      }
    },
  },
})
