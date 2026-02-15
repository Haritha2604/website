import { defineField, defineType } from 'sanity'
import { Seo } from 'schemas/fields'

export default defineType({
  name: 'boardManagementShare',
  title: 'Board Management Shares',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      title: 'Slug',
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 200, // will be ignored if slugify is set
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '_').slice(0, 200),
      },
    }),
    defineField({
      name: 'pageType',
      title: 'Page Type',
      type: 'string',
      options: {
        list: [
          {
            title: 'Board and Management Shareholding',
            value: 'boardManagement',
          },
          { title: 'Major Shareholders', value: 'majorShareholders' },
        ],
      },
    }),
    defineField({
      name: 'tableGroups',
      title: 'Shareholder Groups',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Shareholder Table',
          fields: [
            defineField({
              name: 'tableTitle',
              title: 'Table Title',
              type: 'string',
            }),
            defineField({
              name: 'lastUpdated',
              title: 'Last Updated',
              type: 'string',
            }),
            defineField({
              name: 'tableHeaders',
              title: 'Table Headers',
              type: 'array',
              of: [{ type: 'string' }],
              description: 'Headers for the table columns',
            }),
            defineField({
              name: 'shareholders',
              title: 'Shareholders',
              type: 'array',
              hidden: ({ document }) => document?.pageType !== 'boardManagement',
              of: [
                {
                  type: 'object',
                  fields: [
                    // Fields for "Board and Management Shareholding"
                    defineField({
                      name: 'shareholderName',
                      title: 'Shareholder Name',
                      type: 'string',
                    }),
                    defineField({
                      name: 'position',
                      title: 'Position',
                      type: 'string',
                    }),
                    defineField({
                      name: 'shares',
                      title: 'Shares',
                      type: 'string',
                    }),
                    defineField({
                      name: 'shareOption',
                      title: 'Share Option',
                      type: 'string',
                    }),
                    defineField({
                      name: 'rsus',
                      title: 'RSUS',
                      type: 'string',
                    }),
                  ],
                },
              ],
            }),

            defineField({
              name: 'majorShareholders',
              title: 'Major Shareholders',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'rank',
                      title: 'Rank',
                      type: 'string',
                    }),
                    defineField({
                      name: 'investor',
                      title: 'Investor',
                      type: 'string',
                    }),
                    defineField({
                      name: 'stake',
                      title: 'Stake',
                      type: 'string',
                    }),
                    defineField({
                      name: 'holding',
                      title: 'Holding',
                      type: 'string',
                    }),
                    defineField({
                      name: 'type',
                      title: 'Type',
                      type: 'string',
                    }),
                  ],
                },
              ],
              hidden: ({ document }) => document?.pageType !== 'majorShareholders',
            }),
            defineField({
              name: 'shareOwnBy',
              title: 'Share Own By',
              type: 'text',
            }),
          ],
        },
      ],
    }),
    Seo(),
  ],
})
