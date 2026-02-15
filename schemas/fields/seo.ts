import { defineField } from 'sanity'
import { Image } from '../fields'

export default function Seo() {
  return defineField({
    name: 'seo',
    title: 'SEO & Page Settings',
    type: 'object',
    groups: [
      { name: 'seo', title: 'SEO Settings' },
      { name: 'dom', title: 'Page Settings' }, // New group
    ],
    fields: [
      {
        type: 'string',
        name: 'title',
        title: 'SEO Title',
        group: 'seo',
      },
      {
        type: 'text',
        name: 'description',
        title: 'Meta Description',
        group: 'seo',
      },
      {
        type: 'string',
        name: 'canonicalUrl',
        title: 'Canonical URL',
        description: 'The canonical URL for this page, used for SEO purposes.',
        group: 'seo',
      },
      {
        type: 'string',
        name: 'robots',
        title: 'Robots Meta Tag',
        group: 'seo',
        description: 'Control search engine indexing behavior',
        options: {
          list: [
            { title: 'Index, Follow', value: 'index,follow' },
            { title: 'NoIndex, Follow', value: 'noindex,follow' },
            { title: 'Index, NoFollow', value: 'index,nofollow' },
            {
              title: 'NoIndex, NoFollow',
              value: 'noindex,nofollow',
            },
          ],
          layout: 'dropdown',
          initialValue: 'index,follow',
        },
      },
      {
        ...Image('image'),
        group: 'seo',
      },
      // In your Sanity document schema for SEO
      {
        name: 'schemajson',
        title: 'Structured Data (JSON-LD)',
        description: 'Add one JSON-LD block per item (BreadcrumbList, Article, FAQ, etc.)',
        type: 'array',
        group: 'seo',
        of: [
          {
            type: 'text',
            rows: 10,
            validation: (Rule: any) =>
              Rule.custom((val: string) => {
                try {
                  if (val) JSON.parse(val)
                  return true
                } catch {
                  return 'Invalid JSON'
                }
              }),
          },
        ],
      },
      {
        type: 'string',
        name: 'bodyClass',
        title: 'Body Tag Class',
        description: 'Class to be added to the <body> tag for this page.',
        group: 'dom',
      },
      {
        type: 'text',
        name: 'customStyle',
        title: 'Custom CSS',
        description: 'Custom styles to be included on the page (e.g. <style>...</style>)',
        group: 'dom',
      },
      {
        type: 'text',
        name: 'customScript',
        title: 'Custom Script',
        description: 'Custom scripts to be included on the page (e.g. <script>...</script>)',
        group: 'dom',
      },
      {
        type: 'array',
        name: 'alternateLocales',
        title: 'Alternate locales (hreflang)',
        description: 'Add alternate language URLs for this page (hreflang).',
        group: 'seo',
        of: [
          {
            type: 'object',
            name: 'alt',
            title: 'Alternate',
            fields: [
              {
                type: 'string',
                name: 'hrefLang',
                title: 'Language (hreflang)',
                options: {
                  list: [
                    {
                      title: 'x-default',
                      value: 'x-default',
                    },
                    { title: 'English (en)', value: 'en' },
                    { title: 'German (de)', value: 'de' },
                    { title: 'Polish (pl)', value: 'pl' },
                  ],
                },
                validation: (Rule) => Rule.required(),
              },
              {
                type: 'url',
                name: 'href',
                title: 'URL (absolute)',
                validation: (Rule) =>
                  Rule.required().uri({
                    allowRelative: false,
                  }),
              },
            ],
            preview: {
              select: { title: 'hrefLang', subtitle: 'href' },
            },
          },
        ],
      },
    ],
  })
}
