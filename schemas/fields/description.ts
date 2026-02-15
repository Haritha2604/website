import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'

export default function Description(name: string = 'description') {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'text',
  })
}
