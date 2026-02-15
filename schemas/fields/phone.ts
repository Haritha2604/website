import { defineField } from '@sanity/types'

export default function Phone() {
  return defineField({
    name: 'phone',
    title: 'Phone',
    type: 'string',
  })
}
