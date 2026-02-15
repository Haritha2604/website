import { defineField } from 'sanity'

export default function TalentDevelopmentPanel() {
  return defineField({
    name: 'talentDevelopmentPanel',
    title: 'Product Panel Compressed',
    type: 'object',
    hidden: ({ document }) => !document?.hasProductPanelCompressed,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'name',
        title: 'Name',
        type: 'string',
      }),

      defineField({
        name: 'description',
        title: 'Description',
        type: 'string',
      }),
      defineField({
        title: 'Image',
        name: 'image',
        type: 'image',
        description:
          'Product panel compressed: 505w x 306h. Nearest standard aspect ratio: 5:3. Upload: 1080 x 720',
      }),
      defineField({
        name: 'alt',
        type: 'string',
        title: 'Alternative text',
        description: 'Important for SEO and accessibility.',
      }),
      defineField({
        name: 'features',
        title: 'Features',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              defineField({
                name: 'title',
                title: 'Feature Title',
                type: 'string',
              }),
              defineField({
                name: 'buttonTitle',
                title: 'Button Title',
                type: 'string',
              }),
              defineField({
                name: 'products',
                title: 'Products',
                type: 'reference',
                to: [{ type: 'productV2' }],
                options: {
                  filter: ({ document }: { document: any }) => ({
                    filter: 'language == $lang',
                    params: {
                      lang: document?.language,
                    },
                  }),
                },
              }),
            ],
          },
        ],
      }),
    ],
  })
}
