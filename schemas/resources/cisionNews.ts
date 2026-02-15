import { format, parseISO } from 'date-fns'
import { defineType } from 'sanity'
import { Language } from '../fields'

import { BookIcon } from '@sanity/icons'

import { ReferenceArrays, Seo, ReadonlySlug, Title } from '../fields'

export default defineType({
  name: 'cisionNews',
  title: 'News',
  icon: BookIcon,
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
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    ReadonlySlug('slug'),
    {
      name: 'itemsPerPage',
      title: 'News Per Page',
      type: 'number',
    },
    Title(),
    ReferenceArrays('people', 'person'),
    Seo(),
  ],
  initialValue: {
    date: new Date().toISOString(),
    author: 'Ronty',
  },

  preview: {
    select: {
      title: 'title',
      person: 'author.name',
      date: 'date',
      media: 'heroImage',
      locale: 'language',
    },
    prepare({ title, person, date, media, locale }) {
      const subtitles = [
        person && `by ${person}`,
        date && `on ${format(parseISO(date), 'LLL d, yyyy')}`,
      ].filter(Boolean)
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      const titleWithLang = `${title || 'News'} (${lang})`
      return {
        media,
        title: titleWithLang,
        subtitle: subtitles.join(' '),
      }
    },
  },
})
