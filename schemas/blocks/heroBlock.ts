import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
  anchorField,
  buttonsField,
  backgroundColorField,
  classNameField,
} from './shared/baseFields'

export default defineType({
  name: 'heroBlock',
  title: 'Hero Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    defineField({
      name: 'textAlign',
      title: 'Text alignment',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Center', value: 'center' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'left',
    }),
    defineField({
      name: 'fullHeight',
      title: 'Full viewport height',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'hubspotFormId',
      title: 'HubSpot Form ID',
      description: 'If provided, the right column shows the form.',
      type: 'string',
    }),
    defineField({
      name: 'rightColumnMedia',
      title: 'Right Column Media',
      type: 'object',
      fields: [
        defineField({
          name: 'mediaType',
          title: 'Media Type',
          type: 'string',
          options: {
            list: [
              { title: 'Image', value: 'image' },
              { title: 'Video', value: 'video' },
            ],
            layout: 'radio',
          },
        }),
        defineField({
          name: 'videoUrl',
          title: 'Video URL',
          type: 'url',
          hidden: ({ parent }) => parent?.mediaType !== 'video',
        }),
        Image('image'),
      ],
      options: { collapsible: true, collapsed: true },
    }),
    backgroundColorField,
    buttonsField,
    defineField({
      name: 'badgeList',
      title: 'Supporting badges',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'badge',
          title: 'Badge',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'image',
            }),
          ],
        }),
      ],
      options: { layout: 'tags' },
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'subheading',
    },
    prepare({ title, subtitle }) {
      return {
        title: title ? title : 'Hero block',
        subtitle,
      }
    },
  },
})
