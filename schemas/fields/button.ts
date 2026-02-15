import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'

export default function Button(name: string) {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'object',
    fields: [
      {
        name: 'text',
        title: 'Text',
        type: 'object',
        fields: [
          {
            type: 'reference',
            to: [{ type: 'linkLeadText' }],
            name: 'linkLeadText',
          },
          {
            type: 'string',
            name: 'customText',
            title: 'Custom Text',
          },
        ],
      },
      {
        type: 'url',
        name: 'link',
        title: 'Link',
        validation: (Rule) =>
          Rule.uri({
            scheme: ['http', 'https'],
            allowRelative: true,
          }),
      },
    ],
  })
}
