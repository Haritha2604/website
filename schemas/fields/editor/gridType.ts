import { ThLargeIcon } from '@sanity/icons'
import { defineField } from 'sanity'

const GridType = defineField({
  name: 'grid',
  title: 'Grid',
  type: 'object',
  icon: ThLargeIcon,
  fields: [
    {
      name: 'columns',
      title: 'Columns',
      type: 'number',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'gap',
      title: 'Gap',
      description: 'Gap between items in pixels, percentage, or em',
      type: 'object',
      options: {
        collapsed: true,
        columns: 2,
      },
      fields: [
        defineField({
          name: 'horizontal_Gap',
          title: 'Horizontal Gap',
          type: 'string',
          description: 'Horizontal Gap in px ',
        }),
        defineField({
          name: 'vertical_Gap',
          title: 'Vertical Gap',
          type: 'string',
          description: 'Row or downward gap in px',
        }),
      ],
      validation: (Rule) => Rule.required(),
    },
    // Items
    {
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        {
          name: 'item',
          title: 'Item',
          type: 'object',
          fields: [
            // Title
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            // Image
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: {
              image: 'image',
              title: 'title',
            },
            prepare(selection) {
              const { image, title } = selection
              return {
                media: image,
                title,
              }
            },
          },
        },
      ],
    },
  ],
})

export default GridType
