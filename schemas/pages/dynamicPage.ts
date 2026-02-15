import { defineArrayMember, defineField, defineType } from 'sanity'

import { Language, PreviewLinkField, SeoGeneral } from 'schemas/fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'
import { dynamicPageBlocks } from 'schemas/blocks'

export default defineType({
  name: 'dynamicPage',
  title: 'Landing Pages',
  type: 'document',
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    Language(),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'slug',
      title: 'Slug / URL',
      type: 'slug',
      group: 'content',
      description: 'Full path without leading slash (e.g. "managed-services/example").',
      options: {
        source: 'title',
        slugify: (input: string) =>
          (input || '')
            .toLowerCase()
            .replace(/[^a-z0-9/ -]/g, '')
            .replace(/\s+/g, '-')
            .replace(/\/{2,}/g, '/')
            .replace(/(^\/|\/$)/g, ''),
        isUnique: isUniqueWithinLanguageAt('slug'),
      },
      validation: (Rule) =>
        Rule.required().custom((slug) => {
          if (!slug || !slug.current || /^[a-z0-9]+([-/][a-z0-9]+)*$/.test(slug.current)) {
            return true
          }
          return 'Slug must start with a letter or number and can only contain lowercase letters, numbers, hyphens, and slashes'
        }),
    }),
    PreviewLinkField('previewLink', 'content'),
    defineField({
      name: 'description',
      title: 'Internal description',
      type: 'text',
      rows: 3,
      group: 'content',
    }),
    defineField({
      name: 'builder',
      title: 'Page Builder',
      description: 'Stack sections to compose bespoke landing pages. Drag to reorder.',
      type: 'array',
      of: dynamicPageBlocks.map((block) =>
        defineArrayMember({
          type: block.name,
        }),
      ),
      group: 'content',
      validation: (Rule) => Rule.min(1),
    }),
    SeoGeneral(),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      language: 'language',
    },
    prepare({ title, slug, language }) {
      const bits = [
        language ? `[${String(language).toUpperCase()}]` : null,
        slug || 'Missing slug',
      ].filter(Boolean)

      return {
        title,
        subtitle: bits.join(' • '),
      }
    },
  },
})
