import { HomeIcon, PinIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'

import {
  Address,
  Button,
  Image,
  Phone,
  ReferenceArrays,
  Slug,
  Title,
  Wysiwyg,
  Seo,
} from '../fields'
import faqSection from 'schemas/resources/faqSection'

export default defineType({
  name: 'location',
  title: 'Location',
  icon: HomeIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    Slug('location', (input: string) => input.toLowerCase()),
    Image(),
    defineField({
      name: 'offices',
      title: 'Offices',
      type: 'array',
      of: [
        defineField({
          name: 'office',
          title: 'Office',
          type: 'object',
          icon: PinIcon,
          fields: [
            {
              name: 'title',
              title: 'Location Title',
              type: 'string',
            },
            defineField({
              name: 'addresses',
              title: 'Addresses',
              type: 'array',
              of: [
                {
                  type: 'object',
                  title: 'Address',
                  fields: [
                    {
                      name: 'addressType',
                      title: 'Address Type',
                      type: 'string',
                      options: {
                        list: [
                          {
                            title: 'Postal Address',
                            value: 'postal address',
                          },
                          {
                            title: 'Visiting Address',
                            value: 'visiting address',
                          },
                        ],
                      },
                      validation: (rule) => rule.required(),
                    },
                    Address(),
                    Phone(),
                    {
                      name: 'fax',
                      title: 'Fax',
                      type: 'string',
                    },
                    {
                      name: 'mapLink',
                      title: 'Map Link',
                      type: 'url',
                    },
                  ],
                  preview: {
                    select: {
                      addressType: 'addressType',
                      address1: 'address.address1',
                      city: 'address.city',
                      zipCode: 'address.zipCode',
                      country: 'address.country',
                      phone: 'phone',
                    },
                    prepare(selection) {
                      const { addressType, address1, city, zipCode, country, phone } = selection
                      const title =
                        addressType === 'postal address' ? 'Postal Address' : 'Visiting Address'
                      const subtitle = `${address1 || ''}, ${city || ''}, ${zipCode || ''}`
                      return {
                        title: title,
                        subtitle: subtitle,
                        description: `${country || ''} • Tel: ${phone || 'Not provided'}`,
                      }
                    },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: {
              title: 'title',
              addresses: 'addresses',
            },
            prepare(selection) {
              const { title, addresses = [] } = selection
              const postalCount = addresses.filter(
                (addr: any) => addr.addressType === 'postal address',
              ).length
              const visitingCount = addresses.filter(
                (addr: any) => addr.addressType === 'visiting address',
              ).length

              return {
                title: title || 'Office',
                subtitle: `${postalCount} Postal, ${visitingCount} Visiting Addresses`,
                description:
                  addresses.length > 0
                    ? `${addresses[0]?.address?.address1 || ''}, ${addresses[0]?.address?.city || ''}`
                    : 'No addresses',
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'contactPeople',
      title: 'Contact People',
      type: 'object',
      fields: [Title(), ReferenceArrays('people', 'person')],
    }),
    Wysiwyg('about', 'About'),
    defineField({
      name: 'keyClients',
      title: 'keyClients',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'client' }] }],
    }),

    defineField({
      name: 'productServices',
      title: 'Product and Services',
      type: 'array',
      of: [
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [{ name: 'title', title: 'Title', type: 'string' }, Button('button')],
        }),
      ],
    }),

    defineField({
      name: 'publications',
      title: 'Publications',
      type: 'array',
      of: [
        defineField({
          name: 'button',
          title: 'Button',
          type: 'object',
          fields: [{ name: 'title', title: 'Title', type: 'string' }, Button('button')],
        }),
      ],
    }),
    defineField({
      name: 'hasFAQPanel',
      title: 'Show FAQ Panel',
      type: 'boolean',
      initialValue: false,
    }),
    faqSection(),

    defineField({
      name: 'accreditations',
      title: 'Accreditations',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative text',
              description: 'Important for SEO and accessiblity.',
            },
          ],
        },
      ],
    }),

    defineField({
      name: 'date',
      title: 'Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    Seo(),
  ],
  preview: {
    select: {
      title: 'location',
      date: 'date',
    },
    prepare({ title, date }) {
      return { title: title.toUpperCase(), date }
    },
  },
})
