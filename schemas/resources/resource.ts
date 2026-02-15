import { BookIcon } from '@sanity/icons'
import { format, parseISO } from 'date-fns'
import { defineField, defineType } from 'sanity'

import CtaPanel from 'schemas/fields/ctaPanel'
import description from 'schemas/fields/description'
import RelatedContentPanel from 'schemas/resources/relatedContentPanel'
import {
  Boolean,
  DateTime,
  Image,
  Language,
  PreviewLinkField,
  Reference,
  ReferenceArrays,
  Seo,
  FAQ,
  Slug,
  Title,
  Wysiwyg,
} from '../fields'

export default defineType({
  name: 'resource',
  title: 'Resource',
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
    Title(),
    description(),
    DateTime(),
    Slug('title', (input) =>
      input
        .toLowerCase()
        .replace(/\?/g, '') // First remove question marks entirely
        .replace(/[^a-z0-9]+/g, '-') // Replace other non-alphanumeric characters with underscore
        .replace(/^-|-$/g, ''),
    ),
    PreviewLinkField(),
    Image('heroImage'),
    {
      name: 'landingPageDescription',
      title: 'Landing Page Description',
      type: 'text',
    },

    Wysiwyg('mainContent', 'Main Content'),

    Boolean('hasRelatedContentPanel'),
    RelatedContentPanel(),

    CtaPanel(),

    ReferenceArrays('resourceAuthor', 'resourceAuthor'),
    {
      ...Reference('categories', 'resourceCategory', ({ document }: { document: any }) => {
        const language = document?.language
        return {
          filter: `language == "${language}"`,
        }
      }),
    },

    defineField({
      name: 'downloadForm',
      title: 'Download Form',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: true,
      },
      description:
        'Default values will be used if left empty. Do not  do anything with the form id until you have a new form',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          description: 'Title of the  form. Default: "Download Report"',
          initialValue: 'Download Report',
        }),
        defineField({
          name: 'description',
          title: 'description',
          type: 'string',
          description:
            'Description form. Default:Fill in and press download to access the downloadable file!',
          initialValue: 'Fill in and press download to access the downloadable file!',
        }),
        defineField({
          name: 'image',
          title: 'Image',
          type: 'image',
          description: 'Image must use these width and height. width 95px ,and height 136px ',
        }),
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Important for SEO and accessibility.',
        }),
        defineField({
          name: 'formId',
          title: 'Form ID',
          type: 'string',
          description: 'HubSpot downlaod form ID. Default: "23341b73-c304-42e0-936e-e4a27336b6df"',
          initialValue: '23341b73-c304-42e0-936e-e4a27336b6df',
        }),
      ],
    }),

    FAQ(),
    Seo(),
  ],

  preview: {
    select: {
      title: 'title',
      language: 'language',
      author: 'resourceAuthor.0.title',
      date: 'date',
      media: 'heroImage',
    },
    prepare({ title, language, author, date, media }) {
      const localeNames = { en: 'English', de: 'German', pl: 'Polish' }
      const subtitles = [
        language ? localeNames[language as keyof typeof localeNames] : null,
        author && `by ${author}`,
        date &&
          (() => {
            try {
              return `on ${format(parseISO(date), 'LLL d, yyyy')}`
            } catch {
              return null
            }
          })(),
      ].filter(Boolean)

      return {
        title: title || 'Untitled Resource',
        subtitle: subtitles.join(' '),
        media,
      }
    },
  },
})
