import { defineType } from 'sanity'
import { Wysiwyg, Image, Seo } from '../fields'

export default defineType({
  name: 'zoomInfoUnSubscribe',
  title: 'Zoominfo Unsubscribe Page',
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],

  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'formId',
      title: 'HubSpot Form Id',
      type: 'string',
    },
    Wysiwyg('description', 'Description'),
    Image(),
    Seo(),
  ],
  preview: {
    prepare() {
      return {
        title: 'Zoominfo Unsubscribe Page',
      }
    },
  },
})
