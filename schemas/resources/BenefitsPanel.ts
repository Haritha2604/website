import { defineField } from 'sanity'

export default function BenefitsPanel() {
  return defineField({
    name: 'benefitsPanel',
    title: 'Benefits Panel',
    type: 'object',
    hidden: ({ parent }) => !parent?.hasBenefitsPanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'string',
      }),
      defineField({
        name: 'benefits',
        title: 'Benefits',
        type: 'array',
        of: [
          defineField({
            name: 'benefitItem',
            title: 'Benefit Item',
            type: 'object',
            fields: [
              defineField({
                name: 'icon',
                title: 'Icon',
                type: 'image',
              }),
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
              }),
              defineField({
                name: 'description',
                title: 'Description',
                type: 'text',
              }),
              defineField({
                name: 'panelStyle',
                title: 'Panel Style',
                type: 'string',
                options: {
                  list: [
                    {
                      title: 'Default',
                      value: 'default',
                    },
                    {
                      title: 'Listed',
                      value: 'listed',
                    },
                  ],
                },
                initialValue: 'default',
              }),
            ],
          }),
        ],
      }),
    ],
  })
}
