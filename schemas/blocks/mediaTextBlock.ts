import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, buttonsField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'mediaTextBlock',
  title: 'Media & Text Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      name: 'layout',
      title: 'Media position',
      type: 'string',
      options: {
        list: [
          { title: 'Media left / text right', value: 'mediaLeft' },
          { title: 'Text left / media right', value: 'mediaRight' },
          { title: 'Stacked', value: 'stacked' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'mediaLeft',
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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    buttonsField,
    defineField({
      name: 'media',
      title: 'Media',
      type: 'object',
      validation: (Rule) => Rule.required(),
      fields: [
        Image('image'),
        defineField({
          name: 'caption',
          title: 'Caption',
          type: 'string',
        }),
        defineField({
          name: 'videoUrl',
          title: 'Video URL',
          type: 'url',
        }),
      ],
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'highlight',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'heading',
    },
    prepare({ title }) {
      return {
        title: title || 'Media & text',
      }
    },
  },
})
