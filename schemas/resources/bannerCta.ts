import { defineField } from 'sanity'
import { Description, Image, Button } from '../fields'

export default function BannerCta(hidden: boolean = false) {
  return defineField({
    type: 'object',
    name: 'bannerCta',
    title: 'Banner Cta',
    fields: [Image('image'), Description(), Button('button')],
    hidden: hidden ? ({ document }) => document?.variant !== 'bannerCta' : false,
  })
}
