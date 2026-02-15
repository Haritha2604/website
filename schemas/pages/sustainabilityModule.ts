import { defineType } from 'sanity'

import buildSlug from 'utils/buildUrl'
import { Image, Language, Seo, Slug, Title, Wysiwyg } from '../fields'
export default defineType({
  name: 'sustainabilityModule',
  title: 'Sustainability Module',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    Title(),
    Slug('title', (input: string) =>
      buildSlug({
        page: 'sustainabilityModule',
        params: { slug: input },
      }),
    ),
    Image('image'),
    Wysiwyg('productSummary', 'Product Summary'),
    Wysiwyg('content', 'Content'),
    {
      name: 'cta',
      title: 'Cta',
      type: 'reference',
      to: [
        {
          type: 'cta',
        },
      ],
    },
    Seo(),
  ],
  preview: {
    select: {
      title: 'title',
      logo: 'image',
      locale: 'language',
    },
    prepare: ({ title, logo, locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${title} (${localeNames[locale as keyof typeof localeNames] || locale})`,
        media: logo,
      }
    },
  },
})
