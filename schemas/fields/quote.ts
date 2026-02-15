import { defineField } from '@sanity/types'
import { Button } from 'schemas/fields'
import LandingPageVisibility from './landingPageVisibility'

export default function Quote(landingPageVisibility: boolean = false) {
  return defineField({
    name: 'quote',
    title: 'Quote',
    type: 'object',
    fields: [
      LandingPageVisibility(landingPageVisibility),
      {
        name: 'text',
        title: 'Text',
        type: 'text',
      },
      {
        name: 'author',
        title: 'Author',
        type: 'string',
      },
      Button('button'),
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
    ],
  })
}
