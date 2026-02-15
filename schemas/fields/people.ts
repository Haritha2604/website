import { defineField } from 'sanity'
import personType from 'schemas/resources/person'

export default function People(name: string = 'people', title: string = 'People') {
  return defineField({
    name: name,
    title: title,
    type: 'array',
    of: [{ type: personType.name }],
  })
}
