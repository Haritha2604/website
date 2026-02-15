import { defineField } from 'sanity'

export default function RelatedContentPanel() {
  return defineField({
    name: 'relatedContentPanel',
    title: 'Related Content Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasRelatedContentPanel,
    fields: [
      {
        name: 'contentItems',
        title: 'Content Items',
        type: 'array',
        of: [
          {
            type: 'object',
            name: 'contentItem',
            title: 'Content Item',
            fields: [
              {
                name: 'contentType',
                title: 'Content Type',
                type: 'string',
                options: {
                  list: [
                    { title: 'File', value: 'file' },
                    { title: 'Blog', value: 'blog' },
                    { title: 'Webinar', value: 'webinar' },
                  ],
                  layout: 'radio',
                },
              },
              {
                name: 'type',
                title: 'Title Type',
                type: 'string',
                description:
                  'What is type of content.For example for  file Annual Report,Whitepaper, for blog Blog and for webinar Webinar ',
              },
              {
                name: 'fileTitle',
                title: 'File Title',
                type: 'string',
                hidden: ({ parent }) => parent?.contentType !== 'file',
              },

              {
                name: 'attachFile',
                title: 'Attach File',
                type: 'file',
                hidden: ({ parent }) => parent?.contentType !== 'file',
              },

              {
                name: 'blogReference',
                title: 'Blog Reference',
                type: 'reference',
                to: [{ type: 'blog' }],
                hidden: ({ parent }) => parent?.contentType !== 'blog',
                options: {
                  filter: ({ document }: { document: any }) => ({
                    filter: 'language == $lang',
                    params: {
                      lang: document?.language,
                    },
                  }),
                },
              },
              {
                name: 'webinarReference',
                title: 'Webinar Reference',
                type: 'reference',
                to: [{ type: 'webinar' }],
                hidden: ({ parent }) => parent?.contentType !== 'webinar',
                options: {
                  filter: ({ document }: { document: any }) => ({
                    filter: 'language == $lang',
                    params: {
                      lang: document?.language,
                    },
                  }),
                },
              },
            ],
          },
        ],
      },
    ],
  })
}
