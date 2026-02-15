import { defineField } from 'sanity'

export default function SapPartnerPanel() {
  return defineField({
    title: 'Sap Partner Panel',
    name: 'sapPartnerPanel',
    type: 'array',
    hidden: ({ document }) => !document?.hasSAPPartnerLogoPanel,
    of: [
      {
        title: 'Partner Object',
        name: 'partnerObject',
        type: 'object',
        fields: [
          {
            title: 'Title',
            name: 'title',
            type: 'string',
          },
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
              'Sap partner logo panel: 298w x 216h. Nearest standard aspect ratio: 1.37:1. upload: 1000 x 725',
          }),
          defineField({
            name: 'alt',
            title: 'Alternative text',
            type: 'string',
            description: 'Important for SEO and accessibility.',
          }),
        ],
      },
    ],
  })
}
