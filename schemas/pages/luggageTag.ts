import { defineType } from 'sanity'
import { Wysiwyg, Image, Seo } from '../fields'

export default defineType({
  name: 'luggageTag',
  title: 'Luggage Tag Page',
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
    Image(),
    Wysiwyg('description', 'Description'),
    {
      name: 'hubspotformid',
      title: 'HubSpot Form ID',
      type: 'string',
      description: 'Enter HubSpot form ID. Default: "23341b73-c304-42e0-936e-e4a27336b6df"',
    },
    Seo(),
  ],
  preview: {
    prepare() {
      return {
        title: 'Luggage Tag Page',
      }
    },
  },
})
