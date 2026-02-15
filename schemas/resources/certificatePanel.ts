import { defineField } from 'sanity'

export default function certificatePanel() {
  return defineField({
    name: 'certificatePanel',
    title: 'Certificate Panel',
    type: 'object',
    hidden: ({ parent }) => !parent?.hasCertificatePanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'certificates',
        title: 'Certificates',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              defineField({
                name: 'title',
                title: ' Title',
                type: 'string',
              }),
              defineField({
                name: 'description',
                title: 'Description',
                type: 'string',
              }),
              defineField({
                name: 'image',
                title: 'Image',
                type: 'image',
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
      }),
    ],
  })
}
