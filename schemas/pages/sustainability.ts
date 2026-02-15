import { defineType } from 'sanity'

import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'
import { Button, Image, Language, ReferenceArrays, Seo, Wysiwyg } from '../fields'

export default defineType({
  name: 'sustainability',
  title: 'Sustainability',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      readOnly: false,
      options: {
        isUnique: isUniqueWithinLanguageAt('sustainability.slug'),
      },
    },
    {
      name: 'heroObject',
      title: 'Hero Object',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        Image('image'),
        Wysiwyg('content', 'Content'),
        Button('button'),
      ],
    },
    ReferenceArrays(
      'subSustainability',
      'sustainabilityModule',
      0,
      10,
      false,
      false,
      ({ document }) => ({
        filter: 'language == $lang',
        params: {
          lang: document?.language,
        },
      }),
    ),

    Seo(),
  ],
  preview: {
    select: {
      locale: 'language',
    },
    prepare({ locale }: { locale?: string }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const languageName = localeNames[locale || ''] || locale || 'Unknown'
      return {
        title: `Sustainability Page (${languageName})`,
      }
    },
  },
})
