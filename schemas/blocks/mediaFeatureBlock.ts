import { defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField, themeField } from './shared/baseFields'

export default defineType({
  name: 'mediaFeatureBlock',
  title: 'Media Feature Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    backgroundColorField,
    defineField({
      ...themeField,
      initialValue: 'dark',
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
    defineField({
      name: 'media',
      title: 'Right column media',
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
    defineField({
      ...Image('patternImage'),
      description: 'Optional background pattern for the right column (decorative).',
    }),
    defineField({
      name: 'popup',
      title: 'Video popup',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Popup title',
          type: 'string',
        }),
        defineField({
          name: 'description',
          title: 'Popup description',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'hubspotFormId',
          title: 'HubSpot form ID',
          type: 'string',
        }),
        defineField({
          name: 'youtubeUrl',
          title: 'YouTube URL',
          type: 'url',
        }),
        defineField({
          ...Image('image'),
          title: 'Popup image',
        }),
      ],
    }),
    defineField({
      name: 'cta',
      title: 'CTA',
      type: 'object',
      fields: [
        defineField({
          name: 'label',
          title: 'CTA label',
          type: 'string',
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
        title: title || 'Media feature',
      }
    },
  },
})
