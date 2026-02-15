import { defineField } from 'sanity'

export default function resourcePanelLanding() {
  return defineField({
    name: 'resourcesPanelLanding',
    title: 'Resources Panel ',
    type: 'object',
    hidden: ({ parent }) => !parent?.hasResourcesPanel,
    fields: [
      {
        name: 'heading',
        title: 'Heading',
        type: 'string',
      },
      {
        name: 'resources',
        title: 'Resources',
        type: 'array',
        of: [
          {
            type: 'reference',
            to: [{ type: 'blog' }, { type: 'webinar' }, { type: 'resource' }],
            options: {
              filter: ({ document }: { document: any }) => ({
                filter: 'language == $lang',
                params: { lang: document?.language },
              }),
            },
          },
        ],
      },
    ],
  })
}
