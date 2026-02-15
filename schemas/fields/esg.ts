import { Button, Description } from '../fields'

export default function ESGPanel() {
  return {
    name: 'esgPanel',
    title: 'ESG Panel',
    type: 'array',
    of: [
      {
        type: 'object',
        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          {
            name: 'options',
            title: 'Options',
            type: 'string',
            options: {
              list: [
                { title: 'Image Only', value: 'imageOnly' },
                { title: 'Content', value: 'content' },
                {
                  title: 'Content With Links',
                  value: 'contentWithLinks',
                },
              ],
              layout: 'radio',
            },
          },
          {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {
              hotspot: true,
            },
            fields: [
              {
                name: 'caption',
                title: 'Caption',
                type: 'string',
                description: 'Caption displayed below the image.',
              },
              {
                name: 'alt',
                title: 'Alternative text',
                type: 'string',
                description: 'Important for SEO and accessibility.',
                validation: (rule: any) => rule.required(),
              },
            ],
            hidden: ({ parent }: { parent: { options: string } }): boolean =>
              parent.options !== 'imageOnly',
          },
          {
            name: 'content',
            title: 'Content',
            type: 'object',
            fields: [
              {
                name: 'heading',
                title: 'Heading',
                type: 'string',
              },
              Description(),
              Button('button'),
            ],
            hidden: ({ parent }: { parent: { options: string } }): boolean =>
              parent.options !== 'content',
          },
          {
            name: 'contentWithLinks',
            title: 'Content With Links',
            type: 'object',
            fields: [
              {
                name: 'heading',
                title: 'Heading',
                type: 'string',
              },
              {
                name: 'links',
                title: 'Links',
                type: 'array',
                options: {
                  layout: 'grid',
                  min: 4,
                },
                of: [
                  {
                    type: 'object',
                    name: 'link',
                    fields: [
                      {
                        name: 'title',
                        title: 'Title',
                        type: 'string',
                      },
                      {
                        name: 'url',
                        title: 'URL',
                        type: 'string',
                      },
                    ],
                  },
                ],
              },
            ],
            hidden: ({ parent }: { parent: { options: string } }): boolean =>
              parent.options !== 'contentWithLinks',
          },
        ],
      },
    ],
    initialValue: {
      date: new Date().toISOString(),
      author: 'Ronty',
    },
  }
}
