import { defineField } from 'sanity'
import { Button, Image } from '../fields'

export default function specialIntegrationPanel() {
  return defineField({
    name: 'specialIntegrationPanel',
    title: 'Special Integration Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasSpecialIntegrationPanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        description: 'The main heading for the panel',
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'string',
        description: 'Short description about integration',
      }),
      defineField({
        name: 'icons',
        title: 'Icons',
        type: 'array',
        of: [Image('image')],
      }),
      Button('button'),
    ],
  })
}
