import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'linkLeadText',
  title: 'Link Lead Text',
  type: 'document',
  fields: [
    defineField({
      name: 'keyText',
      title: 'Key Text',
      type: 'string',
    }),
    defineField({
      name: 'valueText',
      title: 'Value Text',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'keyText',
      subtitle: 'valueText',
    },
  },
})
