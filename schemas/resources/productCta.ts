import { defineField } from 'sanity'
import { Description, Image, Title } from '../fields'

export default function ProductCta(
  hiddenFunction?: ({ document, parent }: { document: any; parent: any }) => boolean,
) {
  return defineField({
    type: 'object',
    name: 'productCta',
    title: 'Product CTA',
    fields: [
      Title(),
      Description(),
      {
        type: 'text',
        name: 'content',
        title: 'Content',
      },
      Image('image'),
    ],
    hidden: hiddenFunction || false,
  })
}
