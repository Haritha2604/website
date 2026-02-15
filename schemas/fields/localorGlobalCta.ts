import { defineField } from 'sanity'
import { Button, Description, Image, Reference } from '.'

export default function localorGlobalCta() {
  return {
    name: 'ctaPanel',
    title: 'CTA Panel',
    type: 'object',
    fields: [
      defineField({
        name: 'showCTA',
        title: 'Show CTA',
        description: 'If disabled, CTA will not be displayed',
        type: 'boolean',
      }),
      {
        name: 'options',
        title: 'Options',
        type: 'string',
        hidden: ({ parent }: { parent?: { showCTA?: boolean } }) => parent?.showCTA !== true,
        options: {
          list: [
            { title: 'Local', value: 'local' },
            { title: 'Global', value: 'global' },
          ],
          layout: 'dropdown',
        },
      },
      {
        name: 'local',
        title: 'Local',
        type: 'object',
        fields: [
          Image('image'),
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          Description(),
          {
            type: 'text',
            name: 'content',
            title: 'Content',
          },
          Button('button'),
        ],
        hidden: ({ parent }: { parent?: { showCTA?: boolean; options?: string } }) =>
          parent?.showCTA !== true || parent?.options !== 'local',
      },
      {
        name: 'global',
        title: 'Global',
        type: 'object',
        fields: [Reference('cta', 'cta')],
        hidden: ({ parent }: { parent?: { showCTA?: boolean; options?: string } }) =>
          parent?.showCTA !== true || parent?.options !== 'global',
      },
    ],
  }
}
