import { defineType, defineField } from 'sanity'
import { RocketIcon } from '@sanity/icons'
import { Image, Seo } from '../fields'
import Wysiwyg from '../fields/wysiwyg'
export default defineType({
  name: 'euPayTransparencySurvey',
  title: 'EU Pay Transparency Survey (Page)',
  type: 'document',
  icon: RocketIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    {
      name: 'seo',
      title: 'SEO',
    },
    { name: 'settings', title: 'Settings' },
  ],
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      description: 'Main heading displayed above the survey wizard.',
      initialValue: 'Nordic Readiness for EU Pay Transparency Compliance',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    {
      ...Wysiwyg('content', 'content'),
      group: 'content',
    },
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
          validation: (Rule) => Rule.required().error('Alt text is required'),
        }),
      ],
      group: 'content',
    }),
    // Contact & wiring
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      description: 'Email shown on the thank-you section for queries (also useful as a fallback).',
      initialValue: 'kommunikation@zalaris.de',
      validation: (Rule) => Rule.required().email().error('Provide a valid contact email address'),
      group: 'settings',
    }),
    defineField({
      name: 'zapierEvent',
      title: 'Zapier Event Name',
      type: 'string',
      description: 'Event name sent with submissions (so your Zap can route/branch).',
      initialValue: 'eu_pay_transparency_survey_submission',
      validation: (Rule) => Rule.required(),
      group: 'settings',
    }),
    defineField({
      name: 'enabled',
      title: 'Enable Page',
      type: 'boolean',
      initialValue: true,
      group: 'settings',
    }),
    Seo(),
  ],

  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current',
      media: 'heroImage',
      enabled: 'enabled',
    },
    prepare({ title, subtitle, media, enabled }) {
      return {
        title: title || 'EU Pay Transparency Survey',
        subtitle: `${enabled ? '✅' : '⛔️'} /${subtitle || 'eu-pay-transparency-survey'}`,
        media,
      }
    },
  },
})
