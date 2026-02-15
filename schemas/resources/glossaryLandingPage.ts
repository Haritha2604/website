import { defineField, defineType } from 'sanity'
import { HomeIcon } from '@sanity/icons'
import { Seo } from '../fields'
export default defineType({
  name: 'glossaryLandingPage',
  title: 'Glossary – Landing (Archive)',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro Content',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Short intro shown at the top of /glossary.',
    }),
    // defineField({
    //   name: 'hero',
    //   title: 'Hero',
    //   type: 'hero', // reusing your existing hero object
    // }),
    // defineField({
    //   name: 'seo',
    //   title: 'SEO',
    //   type: 'seo',  // reuse existing
    // }),
    // If you use document-per-locale:
    defineField({
      name: 'locale',
      title: 'Locale',
      type: 'string',
      hidden: true,
    }),
    Seo(),
  ],
  preview: {
    select: { title: 'title' },
    prepare: ({ title }) => ({ title: title || 'Glossary Landing' }),
  },
})
