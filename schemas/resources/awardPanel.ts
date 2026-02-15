import { defineField } from 'sanity'

export default function awardPanel() {
  return defineField({
    name: 'awardPanel',
    title: 'Award Panel',
    type: 'object',
    hidden: ({ parent }) => !parent?.hasAwardPanel,
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
      }),
      defineField({
        name: 'awards',
        title: 'Awards',
        type: 'array',
        of: [
          {
            type: 'object',
            fields: [
              defineField({
                name: 'title',
                title: 'Award Title',
                type: 'string',
              }),
              defineField({
                name: 'description',
                title: 'Award Description',
                type: 'string',
              }),
              defineField({
                name: 'icon',
                title: 'Award Icon',
                type: 'image',
              }),
            ],
          },
        ],
      }),
    ],
  })
}
