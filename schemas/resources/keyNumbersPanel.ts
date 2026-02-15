import { defineField } from 'sanity'

export default function keyNumbersPanel() {
  return defineField({
    name: 'keyNumberPanel',
    title: 'Key Numbers Panel',
    type: 'object',
    hidden: ({ parent }) => !parent?.hasKeyNumberPanel,
    fields: [
      {
        name: 'heading',
        title: 'Heading',
        type: 'string',
      },
      {
        name: 'numbers',
        title: 'Key Figures',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              {
                name: 'value',
                title: 'Value',
                type: 'string',
                description: 'Enter the value (e.g., "1.5M", "150+")',
              },
              {
                name: 'label',
                title: 'Label',
                type: 'string',
                description: 'Enter the description (e.g., "Employees served monthly")',
              },
            ],
          },
        ],
        validation: (Rule: any) => Rule.max(4),
      },
    ],
  })
}
