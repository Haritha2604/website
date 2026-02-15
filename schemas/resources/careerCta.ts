import { defineField } from 'sanity'
import { Button, Description, Image } from '../fields'

export default function CareerCta() {
  return defineField({
    name: 'careerCta',
    title: 'Career Cta',
    type: 'object',
    fields: [
      Image('image'),
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      Description(),
      Button('button'),
    ],
  })
}
