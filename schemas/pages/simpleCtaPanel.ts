import { defineField } from 'sanity'

import { buttonsField } from '../blocks/shared/baseFields'

export default function simpleCtaPanel() {
  return defineField({
    name: 'simpleCtaPanel',
    title: 'Simple CTA Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hassimpleCtaPanel, // enable/disable toggle on the doc
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'text',
      }),
      buttonsField,
      defineField({
        name: 'variant',
        title: 'Layout',
        type: 'string',
        options: {
          list: [
            { title: 'Standard', value: 'standard' },
            { title: 'Wide banner (full width)', value: 'wide' },
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'standard',
      }),
      defineField({
        name: 'background',
        title: 'Background',
        type: 'string',
        options: {
          list: [
            { title: 'Light', value: 'light' },
            { title: 'Dark', value: 'dark' },
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'light',
        validation: (Rule) => Rule.required(),
      }),
    ],
    preview: {
      select: {
        title: 'title',
        button: 'buttons.0.label',
        legacyButton: 'cta.label',
      },
      prepare: ({ title, button, legacyButton }) => ({
        title: title || 'CTA Panel',
        subtitle: button || legacyButton ? `Button: ${button || legacyButton}` : 'No CTA set',
      }),
    },
  })
}
