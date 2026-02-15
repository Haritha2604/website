import { defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import { anchorField, includeAnimationField, classNameField, themeField } from './shared/baseFields'

export default defineType({
  name: 'jumboCtaPanel',
  title: 'Jumbo CTA Panel',
  type: 'object',
  fields: [
    anchorField,
    includeAnimationField,
    classNameField,
    defineField({
      ...themeField,
      initialValue: 'dark',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subheading',
      title: 'Subheading',
      type: 'text',
      rows: 3,
    }),
    Image('image'),
    defineField({
      name: 'formId',
      title: 'HubSpot Form ID',
      type: 'string',
      description: 'The HubSpot form ID to render inside the panel.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'heading',
      theme: 'theme',
    },
    prepare({ title, theme }) {
      return {
        title: title || 'Jumbo CTA Panel',
        subtitle: theme ? `${theme} theme` : 'Theme not set',
      }
    },
  },
})
