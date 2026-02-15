import { defineField } from 'sanity'
import { Wysiwyg } from '../fields'

export default function faqSection() {
  return defineField({
    name: 'faqSection',
    title: 'FAQ Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasFAQPanel,
    fields: [
      defineField({
        name: 'topTitle',
        title: 'Top Title',
        type: 'string',
      }),
      defineField({
        name: 'questionsItems',
        title: 'Questions',
        type: 'array',
        of: [
          defineField({
            name: 'question',
            title: 'question',
            type: 'object',
            fields: [
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
              }),
              Wysiwyg('content', 'Content'),
            ],
          }),
        ],
      }),
    ],
  })
}
