import { defineType } from 'sanity'

import { Seo, Wysiwyg } from '../fields'
export default defineType({
  name: 'debtFinancing',
  title: 'Debt Financing',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },

    {
      name: 'image',
      title: 'Image',
      type: 'image',
    },
    Wysiwyg('content', 'Content'),

    Seo(),
  ],
  preview: {
    select: {
      title: 'title',
      logo: 'image',
    },
    prepare: ({ title, logo }) => {
      return {
        title: title,
        media: logo,
      }
    },
  },
})
