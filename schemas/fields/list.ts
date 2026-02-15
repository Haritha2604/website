import { defineField } from '@sanity/types'

export default function List(
  name: string,
  title: string,
  list: { title: string; value: string }[],
) {
  return defineField({
    name: name,
    title: title,
    type: 'string',
    options: {
      list: list,
    },
  })
}
