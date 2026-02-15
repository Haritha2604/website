import { defineField, defineType } from 'sanity'
import { BasketIcon } from '@sanity/icons'

const letterOptions = [
  ...'abcdefghijklmnopqrstuvwxyz'.split('').map((l) => ({
    title: l.toUpperCase(),
    value: l,
  })),
  ...'0123456789'.split('').map((d) => ({
    title: d,
    value: d,
  })),
]

export default defineType({
  name: 'glossaryLetterPage',
  title: 'Glossary – Letter Page',
  type: 'document',
  icon: BasketIcon,
  fields: [
    defineField({
      name: 'letter',
      title: 'Letter',
      type: 'string',
      options: { list: letterOptions, layout: 'dropdown' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      description: 'Optional custom H1 for this letter page.',
    }),
    defineField({
      name: 'intro',
      title: 'Intro Content',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Content shown above the list for this letter.',
    }),

    // If you use document-per-locale:
    defineField({
      name: 'locale',
      title: 'Locale',
      type: 'string',
      hidden: true,
    }),
  ],
  preview: {
    select: { letter: 'letter', title: 'title' },
    prepare: ({ letter, title }) => ({
      title: (title || 'Letter') + `: ${(letter || '').toUpperCase()}`,
    }),
  },
})
