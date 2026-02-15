import { MasterDetailIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'departments',
  title: 'Departments',
  icon: MasterDetailIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'departments',
      title: 'Departments',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'department' }],
          name: 'department',
        },
      ],
    }),
  ],
})
