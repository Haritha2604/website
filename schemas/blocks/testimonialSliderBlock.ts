import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, includeAnimationField, classNameField } from './shared/baseFields'

export default defineType({
  name: 'testimonialSliderBlock',
  title: 'Testimonial Slider Block',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
    }),
    defineField({
      name: 'slides',
      title: 'Slides',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'slide',
          title: 'Slide',
          type: 'object',
          fields: [
            defineField({
              name: 'quote',
              title: 'Quote',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'name',
              title: 'Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
            }),
            defineField({
              name: 'company',
              title: 'Company',
              type: 'string',
            }),
            Image('companylogo'),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1).max(8).error('Add 1-8 slides.'),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      count: 'slides.length',
    },
    prepare({ title, count }) {
      return {
        title: title || 'Testimonial slider',
        subtitle: `${count || 0} slides`,
      }
    },
  },
})
