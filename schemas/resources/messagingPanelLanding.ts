import { defineField } from 'sanity'
import { Button, Image, Wysiwyg } from 'schemas/fields'

export default function messagingPanelLanding(name: string) {
  return defineField({
    name: name,
    title: 'Messaging Panel',
    type: 'object',
    hidden: ({ parent }) => !parent?.[`has${name.charAt(0).toUpperCase() + name.slice(1)}`],
    options: {
      collapsible: true,
    },
    fields: [
      Image('image'),
      {
        name: 'heading',
        title: 'Heading',
        type: 'string',
      },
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
  })
}
