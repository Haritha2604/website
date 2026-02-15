import { defineField } from 'sanity'
import personType from 'schemas/resources/person'

export default function Person(name: string = 'person', title: string = 'Person') {
  return defineField({
    name: name,
    title: title,
    type: 'reference',
    to: { type: personType.name },
  })
}
