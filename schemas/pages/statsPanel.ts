import { defineField } from 'sanity'

export default function statsPanel() {
  return defineField({
    name: 'statsPanel',
    title: 'Stats Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasStatsPanel, // enable/disable toggle
    fields: [
      defineField({
        name: 'title',
        title: 'Title',
        type: 'string',
        validation: (Rule) => Rule.required(),
      }),
      defineField({
        name: 'description',
        title: 'Description',
        type: 'text',
      }),

      defineField({
        name: 'items',
        title: 'Statistics',
        type: 'array',
        of: [
          defineField({
            name: 'statItem',
            title: 'Stat Item',
            type: 'object',
            fields: [
              defineField({
                name: 'icon',
                title: 'Icon',
                type: 'image', // use image for flexibility (PNG/SVG)
                options: { hotspot: true },
              }),
              defineField({
                name: 'statFigure',
                title: 'Stat Figure',
                type: 'string', // string to allow “150+”, “2M+”, etc.
                validation: (Rule) => Rule.required(),
              }),
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
                validation: (Rule) => Rule.required(),
              }),
              defineField({
                name: 'description',
                title: 'Description',
                type: 'text',
              }),
            ],
            preview: {
              select: {
                title: 'title',
                subtitle: 'statFigure',
                media: 'icon',
              },
              prepare: ({ title, subtitle, media }) => ({
                title: title || 'Untitled stat',
                subtitle: subtitle ? `Figure: ${subtitle}` : undefined,
                media,
              }),
            },
          }),
        ],
        validation: (Rule) => Rule.min(1).error('Add at least one stat item.'),
      }),
    ],
  })
}
