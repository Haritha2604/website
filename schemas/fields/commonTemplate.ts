import camelCaseToNormal from 'utils/camelCaseToNormal'

import Wysiwyg from './wysiwyg'
import { SeoGeneral } from 'schemas/fields'
export default function CommonTemplate(name: string, group: string) {
  return {
    name: name,
    title: camelCaseToNormal(name),
    type: 'object',
    groups: [
      {
        name: 'seo',
        title: 'Seo',
      },
    ],
    fields: [
      {
        name: 'leftColumn',
        title: 'Left Column',
        type: 'object',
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
            options: {
              hotspot: true,
            },
          },
          {
            name: 'alt',
            type: 'string',
            title: 'Alternative text',
            description: 'Important for SEO and accessibility.',
          },
          {
            name: 'description',
            title: 'Description',
            type: 'text',
          },
          Wysiwyg('content', 'Content'),
        ],
      },
      SeoGeneral(),
    ],
    group: group,
  }
}
