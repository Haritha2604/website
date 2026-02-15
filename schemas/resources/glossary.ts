import { defineField, defineType } from 'sanity'
import { BellIcon } from '@sanity/icons'
import { Seo } from '../fields'
const letterOptions = [
  ...'abcdefghijklmnopqrstuvwxyz'.split('').map((l) => ({ title: l.toUpperCase(), value: l })),
  ...'0123456789'.split('').map((d) => ({ title: d, value: d })),
]

export default defineType({
  name: 'glossary',
  title: 'Glossary',
  type: 'document',
  icon: BellIcon,
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    // i18n fallback (keep this even with plugin)
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      options: {
        list: [
          { title: 'English', value: 'en' },
          { title: 'German', value: 'de' },
          { title: 'Polish', value: 'pl' },
        ],
      },
      hidden: true, // authors won’t toggle this manually if you rely on the i18n plugin
    }),

    defineField({
      name: 'word',
      title: 'Word / Term',
      type: 'string',
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'word', maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'letterGroup',
      title: 'Letter Group',
      type: 'string',
      options: { list: letterOptions, layout: 'dropdown' },
      validation: (R) => R.required(),
      description: 'A–Z or 0–9, derived from the first character by default.',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (R) => R.required(),
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }, { type: 'image' }],
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'blogLinks',
      title: 'Blog Links',
      type: 'array',
      description: 'Optional links to related blog posts shown on the glossary term page.',
      of: [
        defineField({
          name: 'blogLink',
          title: 'Blog Link',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Blog Title',
              type: 'string',
              validation: (R) => R.required(),
            }),
            defineField({
              name: 'url',
              title: 'Blog URL',
              type: 'url',
              validation: (R) => R.required(),
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'url',
            },
            prepare: ({ title, subtitle }) => ({
              title: title || 'Untitled',
              subtitle,
            }),
          },
        }),
      ],
    }),
    Seo(),
  ],
  // initialValue: (prev, { document }) => {
  //   const raw = (document?.word || '').trim()
  //   const first = raw.charAt(0).toLowerCase()
  //   if (!first) return {}
  //   const isDigit = /^[0-9]$/.test(first)
  //   return { letterGroup: isDigit ? first : first }
  // },
  preview: {
    select: {
      title: 'word',
      media: 'image',
      subtitle: 'letterGroup',
    },
    prepare({ title, media, subtitle }) {
      return {
        title: title || 'Untitled',
        subtitle: subtitle ? `Group: ${String(subtitle).toUpperCase()}` : '–',
        media,
      }
    },
  },
  orderings: [
    {
      title: 'Word (A → Z)',
      name: 'wordAsc',
      by: [{ field: 'word', direction: 'asc' }],
    },
  ],
})
