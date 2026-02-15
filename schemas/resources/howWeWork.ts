import { defineField } from 'sanity'
export default function howWeWork() {
  return defineField({
    name: 'howWeWork',
    title: 'How We Work',
    type: 'object',
    hidden: ({ document }) => !document?.hasHowWeWorkPanel,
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
        title: 'Image',
        name: 'image',
        type: 'image',
        description:
          'How we work: 523w x 343h. Nearest standard aspect ratio: 3:2. Upload: 1080 x 720',
      }),
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        description: 'Important for SEO and accessibility.',
      }),
      defineField({
        name: 'bulletPoints',
        title: 'Bullet Points',
        type: 'array',
        of: [{ type: 'string' }],
        description: 'List of key points describing how we work',
      }),
    ],
  })
}
