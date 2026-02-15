import { defineField } from '@sanity/types'
export default function CtaPanel() {
  return defineField({
    name: 'ctaPanel',
    title: 'CTA Panel',
    type: 'object',
    fields: [
      {
        name: 'showCTA',
        title: 'Show CTA',
        type: 'boolean',
      },
      {
        name: 'options',
        title: 'Options',
        type: 'string',
        options: {
          list: [
            { title: 'Global', value: 'global' },
            { title: 'Custom Global', value: 'customGlobal' },
            { title: 'Local', value: 'local' },
          ],
        },
      },
      {
        name: 'globalCta',
        title: 'Global Cta',
        type: 'reference',
        to: [{ type: 'globalCta' }],
        options: {},
        hidden: ({ parent }) => parent?.options !== 'global',
      },
      {
        name: 'customGlobalCta',
        title: 'Custom Global Cta',
        type: 'customGlobalCta',
        hidden: ({ parent }) => parent?.options !== 'customGlobal',
      },
      {
        name: 'localCta',
        title: 'Local Cta',
        type: 'reference',
        to: [{ type: 'cta' }],
        hidden: ({ parent }) => parent?.options !== 'local',
      },
    ],
  })
}
