import { defineField } from 'sanity'
import { Button } from '../fields'
export default function heroPanel() {
  return defineField({
    name: 'heroObject',
    title: 'Hero Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasHeroPanel,
    fields: [
      { title: 'Title', name: 'title', type: 'string' },
      { title: 'Sub Heading', name: 'subheading', type: 'string' },
      { title: 'Description', name: 'description', type: 'string' },
      Button('button'),
      defineField({
        name: 'heroStats',
        title: 'Hero Statistics',
        description:
          'Add short key highlights such as “150+ countries covered”, “2m+ employees supported”, etc.',
        type: 'array',
        of: [
          defineField({
            type: 'string',
            name: 'statItem',
            title: 'Stat Item',
          }),
        ],
        options: {
          layout: 'tags', // visually compact tag-like input (optional)
        },
        validation: (Rule) => Rule.min(1).max(5),
      }),
      {
        title: 'Media Type',
        name: 'mediaType',
        type: 'string',
        description: 'What we want to show in hero panel image or video?',
        options: {
          list: [
            { title: 'Image', value: 'image' },
            { title: 'Video', value: 'video' },
          ],
          layout: 'radio',
        },
        initialValue: 'image',
      },
      {
        title: 'Image',
        name: 'image',
        type: 'image',
        description:
          'Always has to be there.Header image: 636w x 417.05h. Nearest standard aspect ratio: 3:2. Upload: 1080 x 720,',
      },
      {
        name: 'alt',
        type: 'string',
        title: 'Alternative text',
        description: 'Important for SEO and accessibility.',
      },
      {
        title: 'Video',
        name: 'video',
        type: 'url',
        description: 'URL of the video from Youtube or Vimeo, remember to use embedded code.',
        validation: (Rule) => Rule.uri({ allowRelative: true }).optional(),
      },
    ],
  })
}
