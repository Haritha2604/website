import { RobotIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import { ReferenceArrays } from 'schemas/fields'

export default defineType({
  name: 'someOfOurCustomer',
  title: 'customer',
  icon: RobotIcon,
  type: 'document',
  fields: [
    {
      name: 'sector',
      title: 'Sector',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    defineField({
      name: 'svg',
      title: 'Select SVG',
      type: 'string',
      options: {
        list: [
          { title: 'Products', value: 'icon_customer_package' },
          { title: 'Infrastructure', value: 'icon_customer_travel' },
          { title: 'Health', value: 'icon_customer_health' },
          { title: 'Retail', value: 'icon_customer_shoppingcart' },
          {
            title: 'Service Industries',
            value: 'icon_customer_connected',
          },
          {
            title: 'Offshore and Energy',
            value: 'icon_customer_electricity',
          },
          {
            title: 'Bank, Insurance and Financial Services',
            value: 'icon_customer_industry',
          },
          {
            title: 'IT, Technology & Telecom',
            value: 'icon_customer_technology',
          },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    ReferenceArrays('customers', 'client'),
  ],
  preview: {
    select: {
      title: 'sector',
    },
    prepare(selection) {
      const { title } = selection
      return {
        title: title,
      }
    },
  },
})
