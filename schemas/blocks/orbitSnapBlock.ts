import { defineArrayMember, defineField, defineType } from 'sanity'

import { anchorField, includeAnimationField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'orbitSnapBlock',
  title: 'Orbit Snap Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Supporting text',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'items',
      title: 'Orbit items',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'item',
          title: 'Item',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label / number',
              type: 'string',
              description: 'Display label such as 01, 02, etc.',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'label',
            },
            prepare({ title, subtitle }) {
              return {
                title: title || 'Orbit item',
                subtitle: subtitle ? `#${subtitle}` : undefined,
              }
            },
          },
        }),
      ],
      validation: (Rule) =>
        Rule.required().min(2).max(6).error('Add between 2 and 6 text entries.'),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'items.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Orbit snap',
        subtitle: `${count || 0} item(s)`,
      }
    },
  },
})
