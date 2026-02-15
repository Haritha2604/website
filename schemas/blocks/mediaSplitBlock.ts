import { defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import Wysiwyg from 'schemas/fields/wysiwyg'

import {
  anchorField,
  backgroundColorField,
  buttonsField,
  classNameField,
  themeField,
} from './shared/baseFields'

export default defineType({
  name: 'mediaSplitBlock',
  title: 'Media Split Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    backgroundColorField,
    themeField,
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Text left / Media right', value: 'textLeft' },
          { title: 'Media left / Text right', value: 'textRight' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'textLeft',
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
    Wysiwyg('body', 'Body'),
    buttonsField,
    defineField({
      name: 'media',
      title: 'Media',
      type: 'object',
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!value) return 'Media is required'
          if (value.mediaType === 'video' && !value.videoUrl) {
            return 'Video URL is required'
          }
          if (value.mediaType !== 'video' && !value.image) {
            return 'Image is required'
          }
          return true
        }),
      fields: [
        defineField({
          name: 'mediaType',
          title: 'Media type',
          type: 'string',
          options: {
            list: [
              { title: 'Image', value: 'image' },
              { title: 'Video', value: 'video' },
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
          initialValue: 'image',
        }),
        defineField({
          ...Image('image'),
          hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
            parent?.mediaType !== 'image',
        }),
        defineField({
          name: 'videoUrl',
          title: 'Video URL',
          type: 'url',
          hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
            parent?.mediaType !== 'video',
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
        title: title || 'Media split',
      }
    },
  },
})
