import { BookIcon } from '@sanity/icons'
import { format, parseISO } from 'date-fns'
import { defineField, defineType } from 'sanity'

import CtaPanel from 'schemas/fields/ctaPanel'
import description from 'schemas/fields/description'
import {
  Button,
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
  name: 'blog',
  title: 'Blog',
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
        .replace(/\?/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    ),
    {
      name: 'blogCategorySilo',
      title: 'Blog SILO Category',
      type: 'string',
      description: 'Where should the blog land?',
      validation: (Rule) => Rule.required().error('Blog SILO Category is required'),
      options: {
        list: [
          { title: 'Managed Services', value: 'managed-services' },
          { title: 'Consulting', value: 'consulting' },
          { title: 'Branding', value: 'branding' },
        ],
        layout: 'dropdown',
        default: 'branding',
      },
    },
    {
      ...Reference('categories', 'blogCategory', ({ document }: { document: any }) => {
        const language = document?.language
        return {
          filter: `language == "${language}"`,
        }
      }),
    },
    PreviewLinkField(),
    Image('heroImage'),
    {
      name: 'landingPageDescription',
      title: 'Landing Page Description',
      type: 'text',
    },

    Wysiwyg('mainContent', 'Main Content'),

    defineField({
      name: 'mostPopularBlogs',
      title: 'Most Popular Blogs',
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'title',
          type: 'string',
        }),
        defineField({
          name: 'popularBlog',
          title: 'Popular Blog',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                Reference('blog', 'blog', ({ document }: { document: any }) => {
                  const language = document?.language
                  return {
                    filter: `language == "${language}"`,
                  }
                }),
                Button('button'),
              ],
              preview: {
                select: {
                  title: 'blog.title',
                  media: 'blog.heroImage',
                },
                prepare({ title, media }) {
                  return {
                    title: title || 'Blog',
                    media: media,
                  }
                },
              },
            },
          ],
        }),
      ],
    }),
    CtaPanel(),
    ReferenceArrays('blogAuthor', 'blogAuthor', 0, null, false, false, ({ document }) => ({
      filter: 'language == $lang',
      params: { lang: document?.language },
    })),

    defineField({
      name: 'signUpForm',
      title: 'Signup Form',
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
          description: 'Title of the signup form. Default will come based on the language',
          initialValue: 'Sign up for email updates',
        }),
        defineField({
          name: 'formId',
          title: 'Form ID',
          type: 'string',
          description: 'HubSpot form ID. Default form will be used if left empty.',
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
      author: 'blogAuthor.0.title', // Follow the reference to get the name
      date: 'date',
      media: 'heroImage',
    },
    prepare({ title, language, author, date, media }) {
      const subtitles = [
        language && `[${language.toUpperCase()}]`,
        author && `by ${author}`,
        date && `on ${format(parseISO(date), 'LLL d, yyyy')}`,
      ].filter(Boolean)

      return { media, title, subtitle: subtitles.join(' ') }
    },
  },
})
