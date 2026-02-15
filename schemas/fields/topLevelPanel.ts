import camelCaseToNormal from 'utils/camelCaseToNormal'
import Button from './button'
import Description from './description'
import Image from './Image'
import Wysiwyg from './wysiwyg'

export default function TopLevelPanel(name?: string) {
  // Use a default value if no name is provided
  const panelName = name || 'topLevelPanel'
  return {
    name: panelName,
    title: camelCaseToNormal(panelName),
    type: 'array',

    hidden: ({ parent }: { parent?: Record<string, any> }) => {
      if (!parent) {
        return false
      }
      const toggleKey = `has${panelName.charAt(0).toUpperCase() + panelName.slice(1)}`
      return toggleKey in parent && parent[toggleKey] === false
    },
    of: [
      {
        type: 'object',
        fields: [
          Image('image'),
          {
            name: 'contentSection',
            title: 'Content Section',
            type: 'object',
            fields: [
              {
                name: 'heading',
                title: 'Heading',
                type: 'string',
              },
              Description(),
              Wysiwyg('content', 'Content'),
              Button('button'),
              {
                type: 'string',
                name: 'position',
                title: 'Position',
                options: {
                  list: [
                    {
                      title: 'Left',
                      value: 'left',
                    },
                    {
                      title: 'Right',
                      value: 'right',
                    },
                  ],
                  layout: 'radio',
                },
                initialValue: 'left',
              },
            ],
          },
        ],
        preview: {
          select: {
            heading: 'contentSection.heading',
            image: 'image',
          },
          prepare(selection: any) {
            const { heading, image } = selection
            return {
              title: heading,
              media: image,
            }
          },
        },
      },
    ],
  }
}
