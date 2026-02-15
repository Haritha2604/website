import { defineField } from '@sanity/types'

export default function HiddenName(initialValue: string) {
  return defineField({
    name: 'name',
    title: 'name',
    type: 'string',
    initialValue: initialValue,
    hidden: true,
    validation: (rule) => rule.required(),
  })
}
