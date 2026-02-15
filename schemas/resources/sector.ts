import { MasterDetailIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import React from 'react'
import SectorIcon from '../../components/SectorIcon'
import { Language } from 'schemas/fields'

export default defineType({
  name: 'sector',
  title: 'Sector',
  icon: MasterDetailIcon,
  type: 'document',
  fields: [
    Language(),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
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
          {
            title: 'Public Services And Other institutions',
            value: 'icon_customer_product',
          },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      language: 'language',
      svgName: 'svg',
    },
    prepare(selection) {
      const { title, svgName, language } = selection as {
        title?: string
        svgName?: string
        language?: string
      }
      return {
        title: title,
        subtitle: language ? `[${language.toUpperCase()}]` : undefined,
        media: svgName
          ? (SectorIcon(svgName, '#E9580C') as unknown as React.ReactNode)
          : MasterDetailIcon,
      }
    },
  },
})
