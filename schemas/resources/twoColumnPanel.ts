import { defineField, defineType } from 'sanity'

export default function twoColumnPanel() {
  return defineField({
    name: 'twoColumnPanel',
    title: 'Two Column Panel',
    type: 'object',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      {
        name: 'content',
        title: 'Content',
        type: 'text',
      },
      {
        name: 'ctatext',
        title: 'CTA Text',
        type: 'string',
      },
      {
        name: 'ctaurl',
        title: 'CTA URL',
        type: 'url',
      },
      {
        name: 'image',
        title: 'Image',
        type: 'image',
        options: { hotspot: true },
      },
    ],
  })
}
