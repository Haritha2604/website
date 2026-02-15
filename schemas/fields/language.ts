import { defineField } from 'sanity'

export default function Language() {
  return defineField({
    name: 'language',
    title: 'Language',
    type: 'string',
    options: {
      list: [
        { title: 'English', value: 'en' },
        { title: 'German', value: 'de' },
        { title: 'Polish', value: 'pl' },
      ],
    },
    validation: (Rule) => Rule.required(),
    initialValue: 'en',
  })
}
