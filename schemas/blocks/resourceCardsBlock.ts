import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, backgroundColorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'resourceCardsBlock',
  title: 'Resource Cards Block',
  type: 'object',
  fields: [
    anchorField,
    backgroundColorField,
    classNameField,
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow',
      type: 'string',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'card',
          title: 'Card',
          type: 'object',
          fields: [
            Image('thumbnail'),
            defineField({
              name: 'badge',
              title: 'Badge',
              type: 'string',
              validation: (Rule) => Rule.required(),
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
            }),
            defineField({
              name: 'ctaLabel',
              title: 'CTA label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'ctaLink',
              title: 'CTA link',
              type: 'string',
              validation: (Rule) =>
                Rule.required().custom((value) => {
                  if (!value) return 'CTA link is required'
                  if (value.startsWith('#') || value.startsWith('/') || /^https?:\/\//.test(value))
                    return true
                  return 'Use a hash (#anchor), relative path, or full URL'
                }),
            }),
            defineField({
              name: 'isExternal',
              title: 'Open in new tab',
              type: 'boolean',
              initialValue: false,
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'cards.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Resource cards',
        subtitle: count ? `${count} cards` : undefined,
      }
    },
  },
})
