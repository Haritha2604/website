import { defineField } from 'sanity'
import { Button } from '../fields'

export default function categoryCardCluster() {
  return defineField({
    name: 'categoryCardCluster',
    title: 'Customer Stories Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasCustomerStoriesPanel,
    fields: [
      defineField({
        name: 'cards',
        title: 'Cards',
        type: 'array',
        of: [
          defineField({
            name: 'card',
            title: 'Card',
            type: 'object',
            fields: [
              defineField({
                name: 'cardName',
                title: 'Card Name',
                type: 'string',
              }),
              {
                name: 'story',
                title: 'story',
                type: 'reference',
                to: [{ type: 'client' }],
                options: {
                  filter: ({ document }: { document: any }) => ({
                    filter: 'language == $lang',
                    params: {
                      lang: document?.language,
                    },
                  }),
                },
              },
            ],
          }),
        ],
      }),
      Button('button'),
    ],
  })
}
