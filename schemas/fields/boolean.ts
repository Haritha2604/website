import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'
export default function Boolean(name: string) {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'boolean',
    initialValue: true,
  })
}
