import { defineArrayMember, defineField, defineType } from 'sanity'

import { ReferenceArrays } from 'schemas/fields'
import Image from 'schemas/fields/Image'

import { anchorField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'logoGridBlock',
  title: 'Logo Grid',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'outerBackground',
      title: 'Outer background color',
      type: 'string',
      description: 'Top bar / surrounding background colour (e.g. #0f1f56).',
    }),
    defineField({
      name: 'innerBackground',
      title: 'Inner background color',
      type: 'string',
      description: 'Card background colour for the logo container (e.g. #f7f5f8).',
    }),
    defineField({
      name: 'sectionClassName',
      title: 'Custom section className',
      type: 'string',
      description: 'Optional CSS classes applied to the section wrapper (for design tweaks).',
    }),
    defineField({
      name: 'columns',
      title: 'Columns',
      type: 'number',
      description: 'Defaults to 4 columns on desktop',
      validation: (Rule) => Rule.min(2).max(6),
    }),
    ReferenceArrays('customerStoryLogos', 'client', 0, null, false, false, ({ document }) => ({
      filter: 'language == $lang',
      params: {
        lang: document?.language,
      },
    })),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'logos.length',
      storyCount: 'customerStoryLogos.length',
    },
    prepare({ title, count, storyCount }) {
      const total = (count || 0) + (storyCount || 0)
      return {
        title: title || 'Logo grid',
        subtitle: total ? `${total} logos` : undefined,
      }
    },
  },
})
