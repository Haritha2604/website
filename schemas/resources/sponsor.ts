import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import { Button, Description, Image, Language, Name, Quote, Seo } from '../fields'

export default defineType({
  name: 'sponsor',
  title: 'Sponsor',
  icon: RobotIcon,
  type: 'document',
  fields: [
    Language(),
    Name(),
    Image('logo'),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      options: {
        isHighlighted: true,
      },
    },
    Description(),
    Image('image'),
    Button('button'),
    Quote(false),
    {
      name: 'optional',
      title: 'Optional',
      type: 'object',
      fields: [
        {
          name: 'videoPanel',
          title: 'Video Panel',
          type: 'object',
          fields: [
            {
              name: 'video',
              title: 'YouTube Video URL',
              type: 'url',
              description:
                'Paste the YouTube video URL here (e.g., https://www.youtube.com/watch?v=xxxxx)',
              validation: (Rule) =>
                Rule.uri({
                  scheme: ['http', 'https'],
                }),
            },
            {
              name: 'videoText',
              title: 'Video Text',
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                },
                {
                  name: 'text',
                  title: 'Text',
                  type: 'text',
                },
              ],
            },
          ],
        },
        {
          name: 'teamZalaris',
          title: 'Team Zalaris',
          type: 'object',
          fields: [
            {
              name: 'teamZalarisTitle',
              title: 'Team Zalaris Section Title',
              type: 'string',
            },
            {
              name: 'team',
              title: 'Team',
              type: 'array',
              of: [
                {
                  type: 'object',
                  title: 'Team Member',
                  fields: [
                    {
                      name: 'image',
                      title: 'Image',
                      type: 'image',
                    },
                    {
                      name: 'alt',
                      type: 'string',
                      title: 'Alternative text',
                      description: 'Important for SEO and accessibility.',
                    },
                    {
                      name: 'title',
                      title: 'Title',
                      type: 'string',
                    },
                    {
                      name: 'location',
                      title: 'Location',
                      type: 'string',
                    },
                    Button('button'),
                  ],
                },
              ],
            },
          ],
        },

        {
          name: 'keyFigures',
          title: 'Key Figures',
          type: 'array',
          of: [
            {
              type: 'object',
              title: 'Figure',
              fields: [
                {
                  name: 'svgName',
                  title: 'Choose SVG',
                  type: 'string',
                  options: {
                    list: ['logo_swimming', 'logo_cycling', 'logo_running', 'logo_bestingmyself'],
                  },
                },
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  description: 'Figure title, e.g., "3.8 km"',
                },
                {
                  name: 'lead',
                  title: 'Lead',
                  type: 'string',
                  description: 'Figure description, e.g., "swimming"',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      logo: 'logo',
      locale: 'language',
    },
    prepare({ title, logo, locale }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return {
        title: `${title} (${lang})`,
        media: logo,
      }
    },
  },
})
