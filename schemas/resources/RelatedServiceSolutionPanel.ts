import { defineField } from 'sanity'

export default function RelatedServiceSolutionPanel() {
  return defineField({
    name: 'relatedServiceSolutionPanel',
    title: 'Related Solutions and Services Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasRelatedSolutionsAndServicesPanel,
    fields: [
      defineField({
        name: 'solutions',
        title: 'Solutions',
        type: 'object',
        fields: [
          defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
          }),
          defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
          }),
          defineField({
            name: 'buttonHeading',
            title: 'Link-Button Heading',
            type: 'string',
          }),
          defineField({
            name: 'productGroups',
            title: 'Product Reference',
            type: 'reference',
            to: [{ type: 'productCategoryV2' }, { type: 'productGroupV2' }, { type: 'productV2' }],
            options: {
              filter: ({ document }: { document: any }) => ({
                filter: 'language == $lang',
                params: {
                  lang: document?.language,
                },
              }),
            },
          }),
          defineField({
            name: 'items',
            title: 'Items',
            type: 'array',
            of: [
              {
                type: 'object',
                fields: [
                  defineField({
                    name: 'buttonHeading',
                    title: 'Heading',
                    type: 'string',
                  }),
                  defineField({
                    name: 'productGroups',
                    title: 'Product Reference',
                    type: 'reference',
                    to: [
                      { type: 'productCategoryV2' },
                      { type: 'productGroupV2' },
                      { type: 'productV2' },
                    ],
                    options: {
                      filter: ({ document }: { document: any }) => ({
                        filter: 'language == $lang',
                        params: {
                          lang: document?.language,
                        },
                      }),
                    },
                  }),
                ],
              },
            ],
          }),
        ],
      }),
      defineField({
        name: 'services',
        title: 'Services',
        type: 'object',
        fields: [
          defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
          }),
          defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
          }),
          defineField({
            name: 'buttonHeading',
            title: 'Link-Button Heading',
            type: 'string',
          }),
          defineField({
            name: 'productGroups',
            title: 'Product Reference',
            type: 'reference',
            to: [{ type: 'productCategoryV2' }, { type: 'productGroupV2' }, { type: 'productV2' }],
            options: {
              filter: ({ document }: { document: any }) => ({
                filter: 'language == $lang',
                params: {
                  lang: document?.language,
                },
              }),
            },
          }),
          defineField({
            name: 'items',
            title: 'Items',
            type: 'array',
            of: [
              {
                type: 'object',
                fields: [
                  defineField({
                    name: 'buttonHeading',
                    title: 'Heading',
                    type: 'string',
                  }),
                  defineField({
                    name: 'productGroups',
                    title: 'Product Reference',
                    type: 'reference',
                    to: [
                      { type: 'productCategoryV2' },
                      { type: 'productGroupV2' },
                      { type: 'productV2' },
                    ],
                    options: {
                      filter: ({ document }: { document: any }) => ({
                        filter: 'language == $lang',
                        params: {
                          lang: document?.language,
                        },
                      }),
                    },
                  }),
                ],
              },
            ],
          }),
        ],
      }),
    ],
  })
}
