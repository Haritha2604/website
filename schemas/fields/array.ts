import { defineField } from '@sanity/types'

export default function SanityArray(name: string, title: string, of: any, grid?: boolean) {
  return defineField({
    name: name,
    title: title,
    type: 'array',
    options: {
      layout: grid ? 'grid' : 'tags',
    },
    of: of,
  })
}
