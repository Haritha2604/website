import { defineField } from 'sanity'
// If you have a shared WYSIWYG field helper, import it:
import { Wysiwyg } from '../fields'

export default function modulePanel() {
  return defineField({
    name: 'modulePanel',
    title: 'Module Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasModulePanel,
    description:
      'Choose one: either Product Panel or Module Panel. The page will break if both are enabled.',
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'text',
      }),
      defineField({
        name: 'modules',
        title: 'Modules',
        type: 'array',
        of: [
          defineField({
            type: 'object',
            name: 'moduleItem',
            title: 'Module Item',
            fields: [
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
                validation: (Rule) => Rule.required(),
              }),
              // Your rich text helper
              Wysiwyg('content', 'Content'),
              defineField({
                name: 'image',
                title: 'Image',
                type: 'image',
                options: { hotspot: true },
              }),
              defineField({
                name: 'alt',
                title: 'Alternative text',
                type: 'string',
                description: 'Important for SEO and accessibility.',
              }),
            ],
            preview: {
              select: { title: 'title', media: 'image' },
              prepare: ({ title, media }) => ({
                title: title || 'Untitled module',
                media,
              }),
            },
          }),
        ],
        validation: (Rule) => Rule.min(1).error('Add at least one module.'),
      }),
    ],
  })
}
