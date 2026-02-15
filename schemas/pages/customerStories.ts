import { MasterDetailIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import { HiddenName, ReferenceArrays, Slug, Title, Seo } from 'schemas/fields'

export default defineType({
  name: 'customerStories',
  title: 'Customer Stories',
  icon: MasterDetailIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    HiddenName('Customer Story'),
    Title(),
    Slug('slug', (input: string) => '/customers/customer-stories'),
    defineField({
      name: 'filter',
      title: 'Filter',
      type: 'object',
      validation: (rule) => rule.required(),
      fields: [
        Title(),
        ReferenceArrays('sectors', 'sector'),
        defineField({
          name: 'clearFields',
          title: 'Clear Fields',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    Seo(),
  ],
})
