import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
  anchorField,
  backgroundColorField,
  buttonsField,
  classNameField,
  themeField,
} from './shared/baseFields'

export default defineType({
  name: 'newHeroBlock',
  title: 'New Hero Block',
  type: 'object',
  fields: [
    anchorField,
    defineField({
      ...themeField,
      initialValue: 'dark',
    }),
    defineField({
      name: 'accentHeading',
      title: 'Accent heading',
      type: 'string',
      description: 'Highlighted heading line (e.g. "One Partner").',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      description: 'Secondary heading line (e.g. "HR transformation").',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'text',
      rows: 3,
    }),
    defineField({
      ...Image('image'),
      description: 'Hero illustration/photo displayed on the right.',
      validation: (Rule) => Rule.required(),
    }),
    buttonsField,
    defineField({
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'stat',
          title: 'Stat',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'string',
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.max(4),
    }),
    backgroundColorField,
    classNameField,
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'accentHeading',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'New Hero Block',
        subtitle: subtitle || 'Hero',
      }
    },
  },
})
