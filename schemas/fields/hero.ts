import { DocumentIcon } from '@sanity/icons'
import { defineField } from 'sanity'

export default function Hero() {
  return defineField({
    name: 'hero',
    title: 'Hero',
    icon: DocumentIcon,
    type: 'object',
    fields: [
      defineField({
        name: 'showHero',
        title: 'Show Hero',
        description: 'If disabled, page title will be displayed instead',
        type: 'boolean',
      }),
      defineField({
        name: 'hero_title',
        title: 'Title',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'media',
        title: 'Media',
        type: 'object',
        groups: [
          {
            name: 'image',
            title: 'Image',
          },
          {
            name: 'video',
            title: 'Video',
          },
        ],
        validation: (rule) => rule.required(),
        fields: [
          {
            name: 'mediaType',
            type: 'string',
            title: 'Show Image, Video or None',
            options: {
              list: [
                { title: 'Image', value: 'image' },
                { title: 'Video', value: 'video' },
                { title: 'None', value: 'none' },
              ],
              layout: 'radio',
              direction: 'horizontal',
            },
          },
          {
            name: 'image',
            type: 'image',
            title: 'Image',
            options: { hotspot: true },
            hidden: ({ parent }) => parent?.mediaType !== 'image',
            group: 'image',
          },
          {
            name: 'video',
            type: 'file',
            title: 'Video',
            hidden: ({ parent }) => parent?.mediaType !== 'video',
            group: 'video',
          },
          {
            name: 'alt',
            type: 'string',
            title: 'Alt',
            hidden: ({ parent }) => parent?.mediaType !== 'image' && parent?.mediaType !== 'video',
          },
        ],
      }),
    ],

    preview: {
      select: {
        title: 'hero_title',
        subtitle: 'media.mediaType',
      },
      prepare({ title, subtitle }) {
        return { title, subtitle }
      },
    },
  })
}
