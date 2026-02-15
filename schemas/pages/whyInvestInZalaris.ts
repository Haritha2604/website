import { defineType } from 'sanity'

import { Seo, Wysiwyg } from '../fields'
export default defineType({
  name: 'whyInvestInZalaris',
  title: 'Why Invest In Zalaris',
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
    {
      name: 'alt',
      type: 'string',
      title: 'Alternative text',
      description: 'Important for SEO and accessibility.',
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
