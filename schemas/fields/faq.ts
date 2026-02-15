import { defineField } from 'sanity'
import { Image } from '../fields'

export default function FAQ() {
  return defineField({
    name: 'faq',
    title: 'FAQ',
    type: 'object',
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        initialValue: 'FAQ',
        description: 'Heading text for the FAQ section (e.g. "FAQ" or "Common questions" )',
      }),
      defineField({
        name: 'items',
        title: 'Items',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              defineField({
                name: 'question',
                title: 'Question',
                type: 'string',
                validation: (Rule: any) => Rule.max(600),
              }),
              defineField({
                name: 'answer',
                title: 'Answer',
                type: 'text',
                description: 'Max 600 characters',
                validation: (Rule: any) => Rule.max(600),
              }),
            ],
            preview: {
              select: {
                title: 'question',
              },
            },
          },
        ],
        options: { sortable: true },
      }),
    ],
  })
}
