import { defineField } from 'sanity'
import fileType from 'schemas/resources/file'

export default function RelatedContentField() {
  return defineField({
    name: 'relatedContent',
    title: 'Related Content',
    type: 'object',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
        initialValue: 'Related Servicess',
      },
      {
        name: 'service',
        title: 'Related Service',
        type: 'reference',
        to: [{ type: 'productCategory' }, { type: 'productGroup' }, { type: 'product' }],
      },
      {
        name: 'customer_story',
        title: 'Related Customer Story',
        type: 'reference',
        to: [{ type: 'client' }],
      },
      {
        name: 'content',
        title: 'Related Content',
        type: 'object',
        fields: [
          fileType('attachFile'),
          {
            name: 'content',
            title: 'Related Content',
            type: 'reference',
            to: [{ type: 'blog' }],
          },
        ],
      },
    ],
  })
}
