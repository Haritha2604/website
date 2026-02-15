import { defineField } from 'sanity'

export default function benefitsSidePanel() {
  return defineField({
    name: 'benefitsSidePanel',
    title: 'Benefits Side Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasBenefitsSidePanel,
    fields: [
      defineField({
        name: 'heading',
        title: 'Heading',
        type: 'string',
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'text',
      }),
      defineField({
        title: 'Image',
        name: 'image',
        type: 'image',
        description:
          'Panel image: 525w x 343h. Nearest standard aspect ratio: 14:9. Upload: 1080 x 720',
      }),
      defineField({
        name: 'alt',
        type: 'string',
        title: 'Alternative text',
        description: 'Important for SEO and accessibility.',
      }),
    ],
  })
}
