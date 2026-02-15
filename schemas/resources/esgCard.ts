import { BookIcon } from '@sanity/icons'
import { defineType } from 'sanity'

import { Button, Description } from '../fields'

export default defineType({
  name: 'esgCard',
  title: 'ESG Card',
  icon: BookIcon,
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'options',
      title: 'Options',
      type: 'string',
      options: {
        list: [
          { title: 'Image Only', value: 'imageOnly' },
          { title: 'Content', value: 'content' },
          { title: 'Content With Links', value: 'contentWithLinks' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'caption',
          title: 'Caption',
          type: 'string',
          description: 'Caption displayed below the image.',
        },
        {
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          description: 'Important for SEO and accessiblity.',
          validation: (rule: any) => rule.required(),
        },
      ],
      hidden: ({ document }) => document?.options !== 'imageOnly',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
        },
        Description(),
        Button('button'),
      ],
      hidden: ({ document }) => document?.options !== 'content',
    },
    {
      name: 'contentWithLinks',
      title: 'Content With Links',
      type: 'object',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
        },
        {
          name: 'links',
          title: 'Links',
          type: 'array',
          options: {
            layout: 'grid',
            min: 4,
          },
          of: [
            {
              type: 'object',
              name: 'link',
              fields: [
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                },
                {
                  name: 'url',
                  title: 'URL',
                  type: 'string',
                },
              ],
            },
          ],
        },
      ],
      hidden: ({ document }) => document?.options !== 'contentWithLinks',
    },
  ],
  initialValue: {
    date: new Date().toISOString(),
    author: 'Ronty',
  },

  preview: {
    select: {
      title: 'title',
      options: 'options',
      media: 'image',
    },
    prepare({ title, options, media }) {
      if (options === 'imageOnly') {
        return {
          title,
          media,
        }
      } else {
        return {
          title,
          subtitle: 'Content',
        }
      }
    },
  },
})
