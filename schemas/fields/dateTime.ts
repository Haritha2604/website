import { defineField } from 'sanity'

export default function DateTime() {
  return defineField({
    name: 'date',
    title: 'Date',
    type: 'datetime',
  })
}
