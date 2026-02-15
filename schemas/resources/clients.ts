import { RobotIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import {
  Boolean,
  Date,
  Description,
  Image,
  Language,
  Name,
  PreviewLinkField,
  Quote,
  Reference,
  Seo,
  Slug,
  Title,
  TopLevelPanel,
  Wysiwyg,
} from '../fields'

export default defineType({
  name: 'client',
  title: 'Client',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    Date(),
    Name(),
    {
      title: 'Logo',
      name: 'logo',
      type: 'image',
      description:
        'The logos on the site uploaded is 663w x 340h. Nearest standard aspect ratio: 2:1. The logos are uploaded as svg.',
    },
    {
      name: 'alt',
      type: 'string',
      title: 'Alternative text',
      description: 'Important for SEO and accessibility.',
    },
    Image('imageCustomersStory'),
    Slug(
      'name',
      (input: string) =>
        '/managed-services/customers/customer-stories/' + input.toLowerCase().replace(/ /g, '-'),
      'managedServicesSlug',
    ),
    Slug(
      'name',
      (input: string) =>
        '/managed-services/resources/customer-stories/' + input.toLowerCase().replace(/ /g, '-'),
      'managedServicesResourcesSlug',
    ),
    Slug(
      'name',
      (input: string) =>
        '/consulting/customers/customer-stories/' + input.toLowerCase().replace(/ /g, '-'),
      'consultingSlug',
    ),
    Slug(
      'name',
      (input: string) =>
        '/consulting/resources/customer-stories/' + input.toLowerCase().replace(/ /g, '-'),
      'consultingResourcesSlug',
    ),
    {
      ...PreviewLinkField(),
      hidden: ({ document }) => document?.hasStory === false,
    },
    Reference('sector', 'sector', ({ document }: { document: any }) => {
      const language = document?.language
      return {
        filter: `language == "${language}"`,
      }
    }),
    Boolean('hasStory'),
    defineField({
      name: 'customerStory',
      title: 'Story',
      type: 'object',
      hidden: ({ document }) => !document?.hasStory,
      fields: [
        defineField({
          name: 'employees',
          title: 'Employees',
          type: 'string',
        }),
        defineField({
          name: 'location',
          title: 'Location',
          type: 'string',
        }),
        defineField({
          name: 'joinedYear',
          title: 'Joined Year',
          type: 'string',
        }),
        Title(),
        Description(),
        Image('heroImage'),

        Wysiwyg('content', 'Content'),
        TopLevelPanel(),
        Quote(),
      ],
    }),
    defineField({
      name: 'technologicalScope',
      title: 'Technology scope',
      type: 'string',
      // initialValue: 'SAP SuccessFactors Employee Central Payroll (ECP)',
      // Simple placeholder for the input
    }),
    defineField({
      name: 'serviceScope',
      title: 'Service scope',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'solution',
      title: 'Solution',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
        list: [
          { title: 'Consulting', value: 'consulting' },
          { title: 'Support', value: 'support' },
          { title: 'Outsourcing', value: 'outsourcing' },
        ],
      },
      // Preselect Consulting + Support like in the screenshot
      initialValue: ['consulting', 'support'],
    }),
    Seo(),
  ],
  preview: {
    select: {
      title: 'name',
      logo: 'logo',
      hasStory: 'hasStory',
      language: 'language',
    },
    prepare({ title, logo, hasStory, language }) {
      const localeNames = { en: '[EN]', de: '[DE]', pl: '[PL]' }
      const localizedLanguage = language
        ? localeNames[language as keyof typeof localeNames] || `[${language.toUpperCase()}]`
        : ''

      return {
        title: title || 'Untitled Client',
        media: logo,
        subtitle: hasStory
          ? `${localizedLanguage} Has a customer story ✔️`
          : `${localizedLanguage} No customer story ❌`,
      }
    },
  },
})
