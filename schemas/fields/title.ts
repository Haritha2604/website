import { defineField } from '@sanity/types'

export default function Title() {
  return defineField({
    name: 'title',
    title: 'Title',
    type: 'text',
  })
}
