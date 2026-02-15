import { defineField, defineType } from 'sanity'
import { Language, ReferenceArrays, Seo } from '../fields'

export default defineType({
  name: 'pastWebinars',
  title: 'Past Webinars',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),

    {
      name: 'pastWebinars',
      title: 'Past  Webinars',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'webinarItem',
          title: 'Webinar Item',
          fields: [
            {
              name: 'webinar',
              title: 'Webinar',
              type: 'reference',
              to: [{ type: 'webinar' }],
              options: {
                filter: ({ document }: { document: any }) => ({
                  filter: 'coalesce(@.__i18n_lang, @.language) == $lang',
                  params: {
                    lang: document?.language || 'en',
                  },
                }),
              },
            },
            {
              name: 'buttonTitle',
              title: 'Button Title',
              type: 'string',
            },
          ],
          preview: {
            select: {
              title: 'webinar.title',
              media: 'webinar.thumbnailImage',
              mediaFallback: 'webinar.image',
            },
            prepare({ title, media, mediaFallback }) {
              return {
                title: title || 'Webinar',
                media: media || mediaFallback,
              }
            },
          },
        },
      ],
    },

    defineField({
      name: 'itemsPerPage',
      title: 'Items Per Page',
      type: 'number',
    }),

    defineField({
      name: 'sidebarWebinars',
      title: 'sidebarWebinars',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Title',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        ReferenceArrays(
          'upcomingEventsAndWebinars',
          'webinar',
          0,
          null,
          false,
          false,
          ({ document }) => ({
            filter: 'coalesce(@.__i18n_lang, @.language) == $lang',
            params: { lang: document?.language || 'en' },
          }),
        ),
      ],
    }),
    Seo(),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      language: 'language',
    },
    prepare({ title, media, language }) {
      const lang = language === 'de' ? '[DE]' : language === 'pl' ? '[PL]' : '[EN]'
      const subtitle = lang
      return {
        title,
        subtitle,
        media,
      }
    },
  },
})
