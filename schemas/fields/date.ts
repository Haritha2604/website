import { defineField } from 'sanity'

export default function Date() {
  return defineField({
    name: 'date',
    title: 'Date',
    type: 'date',
  })
}
