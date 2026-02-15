import { defineField } from '@sanity/types'
export default function ReadonlySlug(slug: string) {
  return defineField({
    name: 'slug',
    title: 'Slug',
    type: 'string',
    readOnly: false,
  })
}
