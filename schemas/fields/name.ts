import { defineField } from '@sanity/types'

export default function Name() {
  return defineField({
    name: 'name',
    title: 'Name',
    type: 'string',
    validation: (rule) => rule.required(),
  })
}
