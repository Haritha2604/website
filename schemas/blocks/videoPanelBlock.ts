import { defineField, defineType } from 'sanity'

import { anchorField, includeAnimationField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'videoPanelBlock',
  title: 'Video Panel',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'background',
      title: 'Background',
      type: 'string',
      description:
        'Optional CSS background value (solid colour or gradient). Leave empty for a transparent background.',
    }),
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
    }),
    defineField({
      name: 'videoUrl',
      title: 'Embed Video URL',
      type: 'url',
      description:
        'Paste the embed URL, e.g. https://www.youtube.com/embed/VIDEO_ID or https://player.vimeo.com/video/VIDEO_ID',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Caption (optional)',
      type: 'string',
    }),
    defineField({
      name: 'rippleOnHover',
      title: 'Hover ripple on play icon',
      type: 'boolean',
      description: 'Adds a soft ripple pulse when hovering over the video.',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'description',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Video panel',
        subtitle: subtitle || 'Embed a YouTube or Vimeo video',
      }
    },
  },
})
