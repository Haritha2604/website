import { defineField, defineType } from 'sanity'
import Image from 'schemas/fields/Image'

import {
  anchorField,
  backgroundColorField,
  buttonsField,
  classNameField,
  themeField,
} from './shared/baseFields'

export default defineType({
  name: 'downloadCtaBlock',
  title: 'Download CTA Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
    defineField({
      ...themeField,
      initialValue: 'dark',
    }),
    defineField({
      name: 'accentHeading',
      title: 'Accent heading',
      type: 'string',
      description: 'Highlighted opening text (e.g. "8 costly mistakes").',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Main line that follows the accent text.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Supporting copy',
      type: 'text',
      rows: 2,
    }),
    defineField({
      ...Image('image'),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      ...buttonsField,
      validation: (Rule) => Rule.required().min(1).max(2),
    }),
  ],
  preview: {
    select: {
      title: 'accentHeading',
      subtitle: 'theme',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Download CTA',
        subtitle: subtitle === 'light' ? 'Light mode' : 'Dark mode',
      }
    },
  },
})
