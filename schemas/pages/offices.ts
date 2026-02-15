import { MasterDetailIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import { ReferenceArrays } from 'schemas/fields'

export default defineType({
  name: 'offices',
  title: 'Offices',
  icon: MasterDetailIcon,
  type: 'document',
  fields: [ReferenceArrays('offices', 'location')],
  preview: {
    prepare() {
      return {
        title: 'Offices',
      }
    },
  },
})
