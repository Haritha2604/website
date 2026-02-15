import { defineType } from 'sanity'

import {
  Button,
  Description,
  Image,
  Language,
  Seo,
  SidebarMenu,
  Slug,
  TopLevelPanel,
  Wysiwyg,
} from '../fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'

export default defineType({
  name: 'companyOverview',
  title: 'Company Overview',
  type: 'document',
  groups: [
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: () => 'Company Overview',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        isUnique: isUniqueWithinLanguageAt('companyOverview.slug'),
      },
    },
    Description(),
    Image('image'),
    Wysiwyg('content', 'Content'),
    Button('button'),
    {
      name: 'missionValue',
      title: 'Mission & Value',
      type: 'object',
      fields: [
        Image('image'),
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
        },
        Slug('heading', (input: string) => '' + input.toLowerCase()),
        Wysiwyg('content', 'Content'),
      ],
    },
    {
      name: 'missionValuePanel',
      title: 'Mission Value Panel',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            Image('image'),
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            Description(),
          ],
        },
      ],
    },

    TopLevelPanel(),
    SidebarMenu(),
    Seo(),
  ],
  preview: {
    select: {
      title: 'title',
      locale: 'language',
    },
    prepare: ({ title, locale }) => {
      const localeNames = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      return {
        title: `${title} (${localeNames[locale as keyof typeof localeNames] || locale})`,
      }
    },
  },
})
