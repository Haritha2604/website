import { defineField } from 'sanity'
import { Button } from 'schemas/fields'

export default function ProductsServicesPanel() {
  return defineField({
    name: 'productsServicesPanel',
    title: 'Products and Services Panel',
    type: 'object',
    fields: [
      defineField({
        name: 'heading',
        title: 'Heading',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'cards',
        title: 'Cards',
        type: 'array',
        of: [
          defineField({
            name: 'card',
            type: 'object',
            fields: [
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
                rows: 3,
              }),
              Button('button'),
            ],
          }),
        ],
        validation: (Rule) => Rule.length(2).error('Exactly 2 cards required'),
      }),
    ],
  })
}
