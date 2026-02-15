import { defineField, defineType } from 'sanity'
import { SeoGeneral, SidebarMenu } from 'schemas/fields'
import { Image } from '../fields'
import fileType from 'schemas/resources/file'
import buildSlug from 'utils/buildUrl'

export default defineType({
  name: 'reportPresentation',
  title: 'Report and Presentation',
  type: 'document',
  groups: [
    {
      name: 'reportPresentation',
      title: 'Report and Presentation',
    },
    {
      name: 'financialCalendar',
      title: 'Financial Calendar',
    },
    {
      name: 'downloadReport',
      title: 'Download Report',
    },
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 200, // will be ignored if slugify is set
        slugify: (input) =>
          buildSlug({
            page: 'investors',
            params: { slug: 'reports-presentations' },
          }),
      },
    },
    {
      name: 'years',
      title: 'Years',
      type: 'array',
      group: 'reportPresentation',
      of: [
        defineField({
          type: 'object',
          name: 'year',
          title: 'Year',
          fields: [
            {
              name: 'yearTitle',
              title: 'Year Title',
              type: 'string',
            },
            {
              name: 'quarters',
              title: 'Quarters',
              type: 'array',
              of: [
                defineField({
                  type: 'object',
                  name: 'quarter',
                  title: 'Quarter',
                  fields: [
                    {
                      name: 'quarterName',
                      title: 'Quarter Name',
                      type: 'string',
                    },
                    fileType('report'),
                    fileType('presentation'),
                    {
                      name: 'externalLink',
                      title: 'External Link',
                      type: 'object',
                      fields: [
                        {
                          name: 'title',
                          title: 'Title',
                          type: 'string',
                        },
                        {
                          name: 'linkUrl',
                          title: 'Link URL',
                          type: 'url',
                        },
                      ],
                    },
                    {
                      name: 'randomFiles',
                      title: 'Random Files',
                      type: 'array',
                      of: [fileType('randomFile')],
                    },
                  ],
                }),
              ],
            },
          ],
        }),
      ],
    },
    SeoGeneral(),
    {
      name: 'financialCalendar',
      title: 'Financial Calendar',
      type: 'object',
      group: 'financialCalendar',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'upcomingEvent',
          title: 'Upcoming Event',
          type: 'string',
        },
        {
          name: 'events',
          title: 'Calendar Events',
          type: 'array',
          of: [
            {
              type: 'object',
              title: 'Calendar Event',
              fields: [
                {
                  name: 'eventTitle',
                  title: 'Event Title',
                  type: 'string',
                },
                {
                  name: 'event',
                  title: 'Event',
                  type: 'array',
                  of: [{ type: 'string' }],
                },
              ],
              preview: {
                select: {
                  title: 'eventTitle',
                },
              },
            },
          ],
        },
        SeoGeneral(),
      ],
    },
    {
      name: 'downloadReport',
      title: 'Download Reports',
      type: 'object',
      group: 'downloadReport',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'upcomingEvent',
          title: 'Upcoming Event',
          type: 'string',
        },
        {
          name: 'eventTitle',
          title: 'Event Title',
          type: 'string',
        },
        {
          name: 'downloadFiles',
          title: 'Download Files',
          type: 'array',
          of: [
            {
              name: 'externalLink',
              title: 'External Link',
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                },
                {
                  name: 'linkUrl',
                  title: 'Link URL',
                  type: 'url',
                },
              ],
            },
          ],
        },
        SeoGeneral(),
      ],
    },
    SidebarMenu(),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
