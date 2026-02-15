import { defineField } from 'sanity'
import { Button } from '../fields'

export default function campaignPanel() {
  return defineField({
    name: 'campaignPanel',
    title: 'Campaign Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasCampaignPanel,
    fields: [
      defineField({
        name: 'cards',
        title: 'Cards',
        type: 'array',
        of: [
          defineField({
            name: 'card',
            title: 'Card',
            type: 'object',
            fields: [
              defineField({
                name: 'cardName',
                title: 'Card Name',
                type: 'string',
              }),
              defineField({
                title: 'Image',
                name: 'image',
                type: 'image',
                description:
                  'Campaign panel: 526w x 345h. Nearest standard aspect ratio: 3:2. Upload: 1080 x 720',
              }),
              defineField({
                name: 'alt',
                type: 'string',
                title: 'Alternative text',
                description: 'Important for SEO and accessibility.',
              }),
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
              }),
              defineField({
                name: 'description',
                title: 'Description',
                type: 'text',
              }),
              Button('button'),
            ],
          }),
        ],
      }),
    ],
  })
}
