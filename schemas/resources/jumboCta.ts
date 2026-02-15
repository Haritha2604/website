import { defineField } from 'sanity'

export default function jumboCta() {
  return defineField({
    name: 'jumboCta',
    title: 'Jumbo CTA',
    type: 'object',
    hidden: ({ document }) => !document?.hasJumboCta, // toggle on the parent doc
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
        rows: 3,
      }),
      defineField({
        name: 'formId',
        title: 'HubSpot Form ID',
        type: 'string',
        description: 'Paste the HubSpot formId for this page/locale',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'image',
        title: 'Image',
        type: 'image',
        options: { hotspot: true },
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'alt',
        title: 'Image Alt',
        type: 'string',
        description: 'Important for accessibility & SEO.',
      }),
    ],
    preview: {
      select: { title: 'title', media: 'image' },
      prepare({ title, media }) {
        return {
          title: title || 'Jumbo CTA',
          subtitle: 'Inline panel',
          media,
        }
      },
    },
  })
}
