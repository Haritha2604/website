import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import { ReferenceArrays, Title } from 'schemas/fields'
export default defineType({
  name: 'listingPages',
  title: 'Listing Pages',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'announcements',
      title: 'Announcements',
    },
    {
      name: 'news',
      title: 'News',
    },
  ],
  fields: [
    {
      name: 'announcements',
      title: 'Announcements',
      type: 'object',
      fields: [Title(), ReferenceArrays('people', 'person')],
      group: 'announcements',
    },
    {
      name: 'news',
      title: 'News',
      type: 'object',
      fields: [Title(), ReferenceArrays('people', 'person')],
      group: 'news',
    },
  ],
  preview: {
    prepare() {
      const title = 'Listing Pages'
      return {
        title,
      }
    },
  },
})
