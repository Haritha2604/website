import { defineField } from 'sanity'
import { Button, Description } from '../fields'

export default function alternativeOverview() {
  return defineField({
    name: 'alternativeOverview',
    title: 'Main Overview Panel Version Two',
    type: 'object',
    hidden: ({ document }) => !document?.hasMainOverviewPanelVersionTwo,
    fields: [
      {
        name: 'heading',
        title: 'Heading',
        type: 'string',
      },
      Description(),
      Button('button'),
      {
        title: 'Image',
        name: 'image',
        type: 'image',
        description:
          'Overview panel: 525w x 343h. Nearest standard aspect ratio: 14:9. Upload: 1080 x 720',
      },
      {
        name: 'alt',
        type: 'string',
        title: 'Alternative text',
        description: 'Important for SEO and accessibility.',
      },
    ],
  })
}
