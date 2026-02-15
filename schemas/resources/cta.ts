import { defineField } from 'sanity'
import ProductCta from './productCta'
import BannerCta from './bannerCta'
import ctaList from '../list/ctaList'
const cta = defineField({
  name: 'cta',
  title: 'Local CTAs',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        layout: 'radio',
        list: ctaList,
      },
    },
    BannerCta(true),
    ProductCta(({ document }) => document?.variant !== 'productCta'),
  ],
  preview: {
    select: {
      title: 'name',
      image: 'image',
    },
    prepare({ title, image }) {
      return {
        title: title,
        media: image,
      }
    },
  },
})

export default cta
