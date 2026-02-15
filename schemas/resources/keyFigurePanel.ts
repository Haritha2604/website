import { defineField } from 'sanity'

export default function keyFigurePanel() {
  return defineField({
    name: 'keyFigurePanel',
    title: 'Key Figure Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasKeyFigurePanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'subtitle',
        title: 'Subtitle',
        type: 'string',
      }),
      defineField({
        name: 'keyFigures',
        title: 'Key Figures',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              defineField({
                name: 'value',
                title: 'Value',
                type: 'string',
              }),
              defineField({
                name: 'label',
                title: 'Label',
                type: 'string',
              }),
            ],
          },
        ],
      }),
      defineField({
        name: 'graphData',
        title: 'Graph Data',
        type: 'array',
        of: [{ type: 'string' }],
        validation: (Rule) => Rule.required().min(3).max(3),
      }),
    ],
  })
}
