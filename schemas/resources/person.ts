import { UserIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import Wysiwyg from '../fields/wysiwyg'
import Seo from '../fields/seo'
export default defineType({
  name: 'person',
  title: 'Person',
  icon: UserIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'firstName',
      title: 'First Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastName',
      title: 'Last Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'middleName',
      title: 'Middle Name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: (document: any) => {
          if (!document.middleName) return `${document.firstName} ${document.lastName}`
          return `${document.firstName} ${document.middleName} ${document.lastName}`
        },
        slugify: (input: any) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 96),
        isUnique: (value: any, context: any) => context.defaultIsUnique(value, context),
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => [rule.email().warning('Email format is required')],
    }),
    defineField({
      name: 'ingress',
      title: 'Ingress',
      type: 'text',
    }),

    Wysiwyg('content', 'Content'),

    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
    }),
    // Wysiwyg('bio', 'Bio'),
    defineField({
      name: 'picture',
      title: 'Picture',
      type: 'image',
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for SEO and accessibility.',
        },
      ],
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    Seo(),
  ],
  preview: {
    select: {
      firstName: 'firstName',
      lastName: 'lastName',
      position: 'position',
      media: 'picture',
    },
    prepare(selection) {
      const { firstName, lastName, position, media } = selection
      return {
        title: `${firstName} ${lastName}`,
        subtitle: position,
        media,
      }
    },
  },
})
