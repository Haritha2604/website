import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
  anchorField,
  backgroundColorField,
  includeAnimationField,
  classNameField,
  buttonsField,
} from './shared/baseFields'

export default defineType({
  name: 'floatingAvatarsBlock',
  title: 'Floating Avatars Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    includeAnimationField,
    classNameField,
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
      name: 'avatars',
      title: 'Avatars',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'avatar',
          fields: [Image('image')],
        }),
      ],
      validation: (Rule) => Rule.min(1).max(6),
    }),
    buttonsField,
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'avatars.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Floating avatars',
        subtitle: `${count || 0} avatar${count === 1 ? '' : 's'}`,
      }
    },
  },
})
