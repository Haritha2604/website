import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'

import { Slug, Title, Description, DateTime, Name } from '../fields'

export default defineType({
  name: 'event',
  title: 'event',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Name(),
    Slug('name', (input: string) => input.toLowerCase().replace(/ /g, '-')),
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      options: {
        dateFormat: 'YYYY-MM-DD',
        calendarTodayLabel: 'Today',
      },
    },
  ],
  preview: {
    select: {
      title: 'name',
      date: 'date',
    },
    prepare({ title, date }) {
      return {
        title,
        subtitle: date,
      }
    },
  },
})
