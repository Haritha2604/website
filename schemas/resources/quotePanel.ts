import { defineField } from 'sanity'
import { Image } from '../fields'
export default function quotePanel() {
  return defineField({
    name: 'quotePanel',
    title: 'Customer Quote Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasCustomerQuotePanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'quote',
        title: 'quote',
        type: 'text',
      }),
      Image('image'),
      defineField({
        name: 'customerName',
        title: 'Customer Name',
        type: 'string',
      }),
      defineField({
        name: 'customerJobTitle',
        title: 'Customer Job Title',
        type: 'string',
      }),
    ],
  })
}
