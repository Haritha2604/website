import { defineField } from 'sanity'

import { Button, Description, Image, Title } from '../fields'
import ProductCta from './productCta'
const cta = defineField({
  name: 'ctaCollection',
  title: 'CTA Collection',
  type: 'document',
  fields: [
    {
      name: 'globalCta',
      title: 'Global Cta',
      type: 'reference',
      to: [{ type: 'globalCta' }],
    },
    {
      name: 'localCtas',
      title: 'Local Ctas',
      type: 'array',
      of: [
        {
          name: 'localCta',
          title: 'Local Cta',
          type: 'reference',
          to: [{ type: 'cta' }],
        },
      ],
    },
  ],

  preview: {
    prepare() {
      return {
        title: 'CTA Collection',
      }
    },
  },
})

export default cta
