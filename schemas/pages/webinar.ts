import { defineField, defineType } from 'sanity'
import { isUniqueWithinLanguageAt } from '../fields/isUnique'
import { Description, Image, Language, ReferenceArrays, Seo, Wysiwyg } from '../fields'

export default defineType({
  name: 'webinar',
  title: 'Webinar',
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
      title: 'Webinar Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'webinarType',
      title: 'Webinar Type',
      type: 'string',
      options: {
        list: [
          { title: 'Upcoming Webinar', value: 'upcomingWebinar' },
          { title: 'On-Demand Webinar', value: 'onDemandWebinar' },
          { title: 'Upcoming Event', value: 'upcomingEvent' },
          { title: 'Past Event', value: 'pastEvent' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'upcomingWebinar',
      validation: (Rule) => Rule.required(),
      description: 'Choose whether this is a future webinar or an on-demand recording.',
    }),
    defineField({
      title: 'Slug',
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 200,
        slugify: (input) =>
          input
            .toLowerCase()
            .replace(/\?/g, '')
            .replace(/[^a-z0-9\s]+/g, '')
            .replace(/\s+/g, '-')
            .slice(0, 200),
        isUnique: isUniqueWithinLanguageAt('slug'),
      },
    }),
    defineField({
      name: 'eventFormat',
      title: 'Type of event (digital / In-Person)',
      type: 'string',
      options: {
        list: [
          {
            title: 'In Person',
            value: 'in-Person',
          },
          { title: 'Digital', value: 'digital' },
        ],
        layout: 'dropdown', // Use dropdown for selection
      },
      initialValue: 'digital',
      validation: (Rule) => Rule.required(),
      description: 'Categorize this event/webinar for display purposes.',
    }),
    {
      name: 'date_and_time',
      title: 'Date',
      type: 'string',
    },
    {
      name: 'duration',
      title: 'Time',
      type: 'string',
    },
    {
      name: 'organizerName',
      title: 'Organizer Name',
      type: 'string',
    },
    {
      name: 'organizerEmail',
      title: 'Organizer Email',
      type: 'string',
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
    },
    defineField({
      name: 'thumbnailImage',
      title: 'Thumbnail Image',
      type: 'image',
      options: {
        hotspot: true, // Optional: enables image focal point selection
      },
      description: 'This image will be used as the thumbnail for the webinar.',
    }),
    Image(),
    Description(),
    Wysiwyg('content', 'Content'),
    // ReferenceArrays('speaker', 'speaker'),
    ReferenceArrays(
      'speaker',
      'speaker',
      0,
      null,
      false,
      false,
      ({ document }) => ({
        filter: 'coalesce(@.__i18n_lang, @.language) == $lang',
        params: { lang: document?.language || 'en' },
      }),
      false,
    ),

    defineField({
      name: 'hubspotForm',
      title: 'HubSpot Form',
      type: 'object',
      fields: [
        defineField({
          name: 'showForm',
          title: 'Show HubSpot Form',
          type: 'boolean',
          description: 'Enable or disable the HubSpot form on this webinar page',
          initialValue: false,
        }),
        defineField({
          name: 'title',
          title: 'Form Title',
          type: 'string',
          description: 'Title displayed above the form',
          hidden: ({ parent }) => !parent?.showForm,
        }),
        defineField({
          name: 'description',
          title: 'Form Description',
          type: 'text',
          description: 'Description text shown above the form',
          rows: 3,
          hidden: ({ parent }) => !parent?.showForm,
        }),

        defineField({
          name: 'formId',
          title: 'HubSpot Form ID',
          type: 'string',
          description: 'The HubSpot form ID from HubSpot Forms tool',
          validation: (Rule) =>
            Rule.custom((formId, context) => {
              const { parent } = context as any
              if (parent?.showForm && !formId) return 'Form ID is required when form is enabled'
              return true
            }),
          hidden: ({ parent }) => !parent?.showForm,
        }),
      ],
    }),
    Seo(),
  ],

  preview: {
    select: {
      title: 'title',
      language: 'language',
      dateTime: 'date_and_time',
      eventFormat: 'eventFormat',
      media: 'image',
    },
    prepare({ title, language, dateTime, eventFormat, media }) {
      const subtitles = [
        language && `[${language.toUpperCase()}]`,
        eventFormat?.toUpperCase() || 'No type',
        dateTime || 'No date',
      ].filter(Boolean)

      return {
        title,
        subtitle: subtitles.join(' – '),
        media,
      }
    },
  },
})
