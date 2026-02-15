import { CogIcon } from '@sanity/icons'
import { defineArrayMember, defineField, defineType } from 'sanity'
import { Image, Language } from 'schemas/fields'

import { MenuWithSubMenu } from './MenuWithSubMenu'

export default defineType({
  name: 'navigation_v2',
  title: 'Navigation V2',
  type: 'document',
  icon: CogIcon,
  groups: [
    {
      name: 'logos',
      title: 'Logos',
    },
    {
      default: true,
      name: 'globalMenu',
      title: 'Global Menu',
    },
    {
      name: 'corporateMenu',
      title: 'About Menu',
    },
    {
      name: 'outsourcing',
      title: 'Managed Services Menu',
    },
    {
      name: 'consulting',
      title: 'Consulting Menu',
    },
    {
      name: 'whoWeServe',
      title: 'Who We Serve Menu',
    },
    {
      name: 'Footer',
      title: 'Footer Menu',
    },
    {
      name: 'languages',
      title: 'Languages',
    },
  ],
  fields: [
    Language(),
    defineField({
      name: 'logos',
      title: 'Logos',
      type: 'object',
      fields: [Image('corporate'), Image('consulting'), Image('outsourcing')],
      group: ['logos'],
    }),
    defineField({
      name: 'globalMenu',
      title: 'Global Menu',
      type: 'object',
      validation: (rule) => rule.required(),
      options: {
        modal: {
          type: 'dialog',
        },
      },
      group: ['globalMenu'],
      fields: [
        {
          name: 'corporateGlobalMenus',
          title: 'About Global Menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required().unique(),
        },
        {
          name: 'consultingGlobalMenus',
          title: 'Consulting Global Menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required().unique(),
        },
        {
          name: 'outsourcingGlobalMenus',
          title: 'Managed Global Menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required().unique(),
        },
      ],
    }),
    defineField({
      name: 'corporate',
      title: 'Corporate',
      type: 'object',
      group: ['corporateMenu'],
      fields: [
        {
          name: 'title',
          type: 'string',
          title: 'Title',
          validation: (rule) => rule.required(),
        },
        {
          name: 'menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', true))],
          validation: (rule) => rule.required(),
          options: {
            modal: {
              type: 'dialog',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'consulting',
      title: 'Consulting',
      type: 'object',
      group: ['consulting'],
      fields: [
        {
          name: 'title',
          type: 'string',
          title: 'Title',
          validation: (rule) => rule.required(),
        },
        {
          name: 'menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required(),
          options: {
            modal: {
              type: 'dialog',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'outsourcing',
      title: 'Managed Services',
      type: 'object',
      fields: [
        {
          name: 'title',
          type: 'string',
          title: 'Title',
          validation: (rule) => rule.required(),
        },
        {
          name: 'menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required(),
          options: {
            modal: {
              type: 'dialog',
            },
          },
        },
      ],
      group: ['outsourcing'],
    }),
    defineField({
      name: 'whoWeServe',
      title: 'Who We Serve ',
      type: 'object',
      group: ['whoWeServe'],
      fields: [
        {
          name: 'title',
          type: 'string',
          title: 'Title',
          validation: (rule) => rule.required(),
        },
        {
          name: 'menus',
          type: 'array',
          of: [defineField(MenuWithSubMenu('menus', false))],
          validation: (rule) => rule.required(),
          options: {
            modal: {
              type: 'dialog',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer Menu',
      type: 'array',
      validation: (rule) => rule.required().unique(),
      group: ['Footer'],
      of: [
        defineArrayMember({
          name: 'column',
          type: 'object',
          fields: [
            {
              name: 'title',
              type: 'string',
              title: 'Column Title',
              validation: (rule) => rule.optional(),
              description:
                'The is the first level title like Product & Market,Corporate Info and Corporate website',
            },
            {
              name: 'subColumns',
              type: 'array',
              description:
                'Sub columns contains first column,send column or/ and third column .For example First Column contains Category, 2nd column contains Insight and Customer Stories',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'subColumnTitle',
                      type: 'string',
                      title: 'Sub-Column Title',
                      validation: (rule) => rule.optional(),
                    },
                    {
                      name: 'rows',
                      type: 'array',
                      description:
                        'Category is example of this row,it can contain multiple or single row',
                      of: [
                        {
                          type: 'object',
                          fields: [
                            {
                              name: 'menuSectionTitle',
                              type: 'string',
                              title: 'Menu Section Title',
                              description:
                                'This title of row title ,Category is example of this title.(keep it empty if column is Corporate website)',
                              validation: (rule) => rule.optional(),
                            },
                            {
                              name: 'menusItem',
                              description: 'These are menu item/links that',
                              type: 'array',
                              of: [
                                {
                                  type: 'object',
                                  fields: [
                                    {
                                      name: 'title',
                                      type: 'string',
                                      title: 'Page Title',
                                      validation: (rule) => rule.optional(),
                                    },
                                    {
                                      name: 'marginTop',
                                      title: 'Margin from Top',
                                      type: 'number',
                                      validation: (rule) => rule.optional(),
                                    },

                                    {
                                      name: 'pageUrl',
                                      title: 'Page Url',
                                      type: 'string',
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        }),
      ],
    }),
    defineField({
      name: 'bottomPanel',
      title: 'Bottom Panel',
      description: 'Used for changing social meida link,copyright, adress and Phone number.',
      type: 'object',
      group: ['Footer'],
      fields: [
        defineField({
          name: 'copyRight',
          title: 'Copyright',
          type: 'string',
        }),
        defineField({
          name: 'address',
          title: 'Address',
          type: 'string',
        }),
        defineField({
          name: 'phone',
          title: 'Phone No:',
          type: 'string',
        }),
        defineField({
          name: 'socialMedia',
          title: 'Social Media',
          type: 'object',
          fields: [
            defineField({
              name: 'XLink',
              title: 'X Link',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            }),
            defineField({
              name: 'linkedinLink',
              title: 'Linkedin Link',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            }),
            defineField({
              name: 'facebookLink',
              title: 'Facebook Link',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            }),
            defineField({
              name: 'youtubeLink',
              title: 'Youtube Link',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            }),
            defineField({
              name: 'instagramLink',
              title: 'Instagram Link',
              type: 'url',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'languages',
      title: 'Languages',
      type: 'array',
      validation: (rule) => rule.required().unique(),
      group: ['languages'],
      of: [
        defineField({
          name: 'language',
          type: 'string',
        }),
      ],
    }),
  ],
  preview: {
    select: {
      locale: 'language',
    },
    prepare: ({ locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `Navigation (${localeNames[locale as keyof typeof localeNames] || locale})`,
      }
    },
  },
})
