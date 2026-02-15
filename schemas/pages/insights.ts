import { MasterDetailIcon } from '@sanity/icons'
import { defineField, defineType } from 'sanity'
import {
  Button,
  Description,
  Image,
  Language,
  PreviewLinkField,
  Reference,
  ReferenceArrays,
  ReferenceArrayWithFeatured,
  SeoGeneral,
  SidebarMenu,
  Title,
} from 'schemas/fields'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'

export default defineType({
  name: 'insights',
  title: 'Customers & Resources',
  icon: MasterDetailIcon,
  type: 'document',
  groups: [
    {
      name: 'shared',
      title: 'Shared',
      default: true,
    },
    {
      name: 'outsourcing',
      title: 'Managed Services',
    },
    {
      name: 'consulting',
      title: 'Consulting',
    },
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
  ],
  fields: [
    Language(),
    {
      name: 'shared',
      title: 'Shared',
      group: 'shared',
      type: 'object',
      groups: [
        {
          name: 'webinar',
          title: 'Events & Webinars',
        },
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Our customers',
          default: true,
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
        },

        {
          name: 'sidebarMenu',
          title: 'Sidebar Menu',
        },
      ],
      fields: [
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredBlog',
              title: 'Featured Blog',
              type: 'object',
              fields: [
                defineField({
                  name: 'blog',
                  title: ' Blog',
                  type: 'reference',
                  to: [{ type: 'blog' }],
                  options: {
                    filter: ({ document }: { document: any }) => ({
                      filter: 'language == $lang',
                      params: {
                        lang: document?.language,
                      },
                    }),
                  },
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'Blogs Per Page',
              type: 'number',
            }),
            defineField({
              name: 'mostPopularBlogs',
              title: 'Most Popular Blogs',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'title',
                  type: 'string',
                }),
                defineField({
                  name: 'popularBlog',
                  title: 'Popular Blog',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        Reference('blog', 'blog', ({ document }: { document: any }) => ({
                          filter: 'language == $lang',
                          params: {
                            lang: document?.language,
                          },
                        })),
                        Button('button'),
                      ],
                      preview: {
                        select: {
                          title: 'blog.title',
                          media: 'blog.heroImage',
                          buttonTitle: 'button.text.customText',
                        },
                        prepare({ title, media, buttonTitle }) {
                          return {
                            title: title || buttonTitle || 'Blog',
                            media,
                          }
                        },
                      },
                    },
                  ],
                }),
              ],
            }),

            defineField({
              name: 'resourceBottomPanel',
              title: 'Resource Bottom Panel',
              type: 'object',
              fields: [
                Image('image'),
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                Description(),
                Button('button'),
              ],
            }),

            defineField({
              name: 'signUpForm',
              title: 'Signup Form',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'formId',
                  title: 'Form ID',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'blogLandingPage',
        },
        {
          name: 'webinar',
          title: 'Webinar ',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Webinar Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            PreviewLinkField(),
            {
              name: 'featuredWebinars',
              title: 'Featured Webinar or Events',
              type: 'object',
              fields: [
                Reference('featuredWebinar', 'webinar', ({ document }: { document: any }) => {
                  const language = document?.language
                  return {
                    filter: `language == "${language}"`,
                  }
                }),
                {
                  name: 'buttonTitle',
                  title: 'Button Title',
                  type: 'string',
                },
              ],
              preview: {
                select: {
                  title: 'featuredWebinar.title',
                  mediaThumb: 'featuredWebinar.thumbnailImage',
                  mediaImage: 'featuredWebinar.image',
                },
                prepare({ title, mediaThumb, mediaImage }) {
                  return {
                    title: title || 'Featured webinar',
                    media: mediaThumb || mediaImage,
                  }
                },
              },
            },

            {
              name: 'upcomingWebinarsSection',
              title: 'Upcoming Webinars',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'webinarItem',
                  title: 'Webinar Item',
                  fields: [
                    {
                      name: 'webinar',
                      title: 'Webinar',
                      type: 'reference',
                      to: [{ type: 'webinar' }],
                      options: {
                        filter: ({ document }: { document: any }) => {
                          const language = document?.language
                          return {
                            filter: `language == "${language}"`,
                          }
                        },
                      },
                    },
                    {
                      name: 'buttonTitle',
                      title: 'Button Title',
                      type: 'string',
                    },
                  ],
                  preview: {
                    select: {
                      title: 'webinar.title',
                      mediaThumb: 'webinar.thumbnailImage',
                      mediaImage: 'webinar.image',
                    },
                    prepare({ title, mediaThumb, mediaImage }) {
                      return {
                        title: title || 'upcoming Webinar',
                        media: mediaThumb || mediaImage,
                      }
                    },
                  },
                },
              ],
            },

            defineField({
              name: 'pastWebinarsOnDemandSection',
              title: 'Past Webinars - On Demand Section',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                }),
                defineField({
                  name: 'pastWebinarsOnDemand',
                  title: 'Past Webinars On Demand',
                  type: 'array',
                  of: [
                    defineField({
                      type: 'object',
                      name: 'webinarItem',
                      title: 'Webinar Item',
                      fields: [
                        defineField({
                          name: 'webinar',
                          title: 'Webinar',
                          type: 'reference',
                          to: [{ type: 'webinar' }],
                          options: {
                            filter: ({ document }: { document: any }) => {
                              const language = document?.language
                              return {
                                filter: `language == "${language}"`,
                              }
                            },
                          },
                        }),
                        defineField({
                          name: 'buttonTitle',
                          title: 'Button Title',
                          type: 'string',
                        }),
                      ],
                      preview: {
                        select: {
                          title: 'webinar.title',
                          mediaThumb: 'webinar.thumbnailImage',
                          mediaImage: 'webinar.image',
                        },
                        prepare({ title, mediaThumb, mediaImage }) {
                          return {
                            title: title || 'Past Webinars On Demand',
                            media: mediaThumb || mediaImage,
                          }
                        },
                      },
                    }),
                  ],
                }),
              ],
            }),

            defineField({
              name: 'pastEventsInPersonSection',
              title: 'Past Events - In Person Section',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                }),
                defineField({
                  name: 'pastEventsInPerson',
                  title: 'Past Events In Person',
                  type: 'array',
                  of: [
                    defineField({
                      type: 'object',
                      name: 'eventItem',
                      title: 'Event Item',
                      fields: [
                        defineField({
                          name: 'webinar',
                          title: 'Webinar',
                          type: 'reference',
                          to: [{ type: 'webinar' }],
                          options: {
                            filter: ({ document }: { document: any }) => {
                              const language = document?.language
                              return {
                                filter: `language == "${language}"`,
                              }
                            },
                          },
                        }),
                        defineField({
                          name: 'buttonTitle',
                          title: 'Button Title',
                          type: 'string',
                        }),
                      ],
                      preview: {
                        select: {
                          title: 'webinar.title',
                          mediaThumb: 'webinar.thumbnailImage',
                          mediaImage: 'webinar.image',
                        },
                        prepare({ title, mediaThumb, mediaImage }) {
                          return {
                            title: title || 'Event',
                            media: mediaThumb || mediaImage,
                          }
                        },
                      },
                    }),
                  ],
                }),
              ],
            }),

            defineField({
              name: 'sidebarWebinars',
              title: 'sidebarWebinars',
              type: 'object',
              fields: [
                defineField({
                  name: 'pastWebinarsOnDemandSidebar',
                  title: 'Sidebar: Past Webinars (On Demand)',
                  type: 'object',
                  options: {
                    collapsible: true,
                    collapsed: true,
                  },
                  fields: [
                    defineField({
                      name: 'title',
                      title: 'Section Title',
                      type: 'string',
                      description: 'e.g., "Past Webinars - On Demand Online"',
                      validation: (Rule) => Rule.required(),
                    }),
                    ReferenceArrays(
                      'pastWebinarsOnDemand',
                      'webinar',
                      0,
                      null,
                      false,
                      false,
                      ({ document }) => ({
                        filter: 'language == $lang',
                        params: {
                          lang: document?.language,
                        },
                      }),
                    ),
                    Button('button'),
                  ],
                }),

                defineField({
                  name: 'pastEventsInPersonSidebar',
                  title: 'Sidebar: Past Events (In Person)',
                  type: 'object',
                  options: {
                    collapsible: true,
                    collapsed: true,
                  },
                  fields: [
                    defineField({
                      name: 'title',
                      title: 'Section Title',
                      type: 'string',
                      description: 'e.g., "Past Events - In Person"',
                    }),
                    ReferenceArrays(
                      'pastEventsInPerson',
                      'webinar',
                      0,
                      null,
                      false,
                      false,
                      ({ document }) => ({
                        filter: 'language == $lang',
                        params: {
                          lang: document?.language,
                        },
                      }),
                    ),
                    Button('button'),
                  ],
                }),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'webinar',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Some of our customers',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'consultingSlug',
              title: 'Consulting Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/consulting/customers/' + input
                },
                isUnique: isUniqueWithinLanguageAt('shared.someOfOurCustomers.consultingSlug'),
              },
              readOnly: true,
            },
            {
              name: 'outsourcingSlug',
              title: 'Outsourcing Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/managed-services/customers/' + input
                },
                isUnique: isUniqueWithinLanguageAt('shared.someOfOurCustomers.outsourcingSlug'),
              },
              readOnly: true,
            },
            ReferenceArrays('sectors', 'someOfOurCustomer'),
            SeoGeneral(),
          ],
          group: 'someOfOurCustomers',
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'slug',
              title: 'Slug',
              type: 'string',
              initialValue: () => {
                isHighlighted: true
                return 'insights/customer-stories'
              },
              readOnly: false,
            },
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
                ReferenceArrayWithFeatured(
                  'featuredClient',
                  'client',
                  3,
                  6,
                  ({ document }) => ({
                    filter: 'hasStory == true && language == $lang',
                    params: { lang: document?.language },
                  }),
                  true,
                ),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'customerStories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredResource',
              title: 'Featured Resource',
              type: 'object',
              fields: [
                defineField({
                  name: 'resource',
                  title: 'Resource',
                  type: 'reference',
                  to: [{ type: 'resource' }],
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'Items Per Page',
              type: 'number',
            }),
            SeoGeneral(),
          ],
          group: 'resourceLibrary',
        },

        SidebarMenu(),
      ],
    },
    {
      name: 'consulting',
      title: 'Consulting',
      group: 'consulting',
      type: 'object',
      groups: [
        {
          name: 'webinar',
          title: 'Webinar',
        },
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Some of our customers',
          default: true,
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
        },

        {
          name: 'sidebarMenu',
          title: 'Sidebar Menu',
        },
      ],
      fields: [
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredBlog',
              title: 'Featured Blog',
              type: 'object',
              fields: [
                defineField({
                  name: 'blog',
                  title: ' Blog',
                  type: 'reference',
                  to: [{ type: 'blog' }],
                  options: {
                    filter: ({ document }: { document: any }) => ({
                      filter: 'language == $lang',
                      params: {
                        lang: document?.language,
                      },
                    }),
                  },
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'News Per Page',
              type: 'number',
            }),
            defineField({
              name: 'mostPopularBlogs',
              title: 'Most Popular Blogs',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'title',
                  type: 'string',
                }),
                defineField({
                  name: 'popularBlog',
                  title: 'Popular Blog',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        Reference('blog', 'blog', ({ document }: { document: any }) => ({
                          filter: 'language == $lang',
                          params: {
                            lang: document?.language,
                          },
                        })),
                        Button('button'),
                      ],
                      preview: {
                        select: {
                          title: 'blog.title',
                          media: 'blog.heroImage',
                          buttonTitle: 'button.text.customText',
                        },
                        prepare({ title, media, buttonTitle }) {
                          return {
                            title: title || buttonTitle || 'Blog',
                            media,
                          }
                        },
                      },
                    },
                  ],
                }),
              ],
            }),

            defineField({
              name: 'resourceBottomPanel',
              title: 'Resource Bottom Panel',
              type: 'object',
              fields: [
                Image('image'),
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                Description(),
                Button('button'),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'blogLandingPage',
        },
        {
          name: 'webinar',
          title: 'Webinar ',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Webinar Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            PreviewLinkField(),

            Reference('featuredWebinar', 'webinar'),
            ReferenceArrays('twoWebinar', 'webinar'),

            defineField({
              name: 'sidebarWebinars',
              title: 'sidebarWebinars',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                ReferenceArrays('upcomingWebinar', 'webinar'),
                defineField({
                  name: 'pastWebinarTitle',
                  title: 'Past Webinar Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                Button('button'),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'webinar',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Some of our customers',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'consultingSlug',
              title: 'Consulting Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/consulting/customers/' + input
                },
              },
              readOnly: true,
            },
            {
              name: 'outsourcingSlug',
              title: 'Outsourcing Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/managed-services/customers/' + input
                },
              },
              readOnly: true,
            },
            ReferenceArrays('sectors', 'someOfOurCustomer'),
            SeoGeneral(),
          ],
          group: 'someOfOurCustomers',
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'slug',
              title: 'Slug',
              type: 'string',
              initialValue: () => {
                isHighlighted: true
                return 'insights/customer-stories'
              },
              readOnly: false,
            },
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
                ReferenceArrayWithFeatured('featuredClient', 'client', 3, 6, 'hasStory', true),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'customerStories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredResource',
              title: 'Featured Resource',
              type: 'object',
              fields: [
                defineField({
                  name: 'Resource',
                  title: 'Resource',
                  type: 'reference',
                  to: [{ type: 'resource' }],
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'Items Per Page',
              type: 'number',
            }),
            SeoGeneral(),
          ],
          group: 'resourceLibrary',
        },

        SidebarMenu(),
      ],
    },
    {
      name: 'outsourcing',
      title: 'Managed Services',
      group: 'outsourcing',
      type: 'object',
      groups: [
        {
          name: 'webinar',
          title: 'Webinar',
        },
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Some of our customers',
          default: true,
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
        },

        {
          name: 'sidebarMenu',
          title: 'Sidebar Menu',
        },
      ],
      fields: [
        {
          name: 'blogLandingPage',
          title: 'Blog Landing Page',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredBlog',
              title: 'Featured Blog',
              type: 'object',
              fields: [
                defineField({
                  name: 'blog',
                  title: ' Blog',
                  type: 'reference',
                  to: [{ type: 'blog' }],
                  options: {
                    filter: ({ document }: { document: any }) => ({
                      filter: 'language == $lang',
                      params: {
                        lang: document?.language,
                      },
                    }),
                  },
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'News Per Page',
              type: 'number',
            }),
            defineField({
              name: 'mostPopularBlogs',
              title: 'Most Popular Blogs',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'title',
                  type: 'string',
                }),
                defineField({
                  name: 'popularBlog',
                  title: 'Popular Blog',
                  type: 'array',
                  of: [
                    {
                      type: 'object',
                      fields: [
                        Reference('blog', 'blog', ({ document }: { document: any }) => ({
                          filter: 'language == $lang',
                          params: {
                            lang: document?.language,
                          },
                        })),
                        Button('button'),
                      ],
                    },
                  ],
                }),
              ],
            }),

            defineField({
              name: 'resourceBottomPanel',
              title: 'Resource Bottom Panel',
              type: 'object',
              fields: [
                Image('image'),
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                Description(),
                Button('button'),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'blogLandingPage',
        },
        {
          name: 'webinar',
          title: 'Webinar ',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Webinar Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            PreviewLinkField(),

            Reference('featuredWebinar', 'webinar'),
            ReferenceArrays('twoWebinar', 'webinar'),

            defineField({
              name: 'sidebarWebinars',
              title: 'sidebarWebinars',
              type: 'object',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                ReferenceArrays('upcomingWebinar', 'webinar'),
                defineField({
                  name: 'pastWebinarTitle',
                  title: 'Past Webinar Title',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                Button('button'),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'webinar',
        },
        {
          name: 'someOfOurCustomers',
          title: 'Some of our customers',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'consultingSlug',
              title: 'Consulting Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/consulting/customers/' + input
                },
              },
              readOnly: true,
            },
            {
              name: 'outsourcingSlug',
              title: 'Outsourcing Slug',
              type: 'slug',
              options: {
                source: () => {
                  return 'our-customers'
                },
                slugify: (input) => {
                  return '/managed-services/customers/' + input
                },
              },
              readOnly: true,
            },
            ReferenceArrays('sectors', 'someOfOurCustomer'),
            SeoGeneral(),
          ],
          group: 'someOfOurCustomers',
        },
        {
          name: 'customerStories',
          title: 'Customer Stories',
          type: 'object',
          fields: [
            Title(),
            {
              name: 'slug',
              title: 'Slug',
              type: 'string',
              initialValue: () => {
                isHighlighted: true
                return 'insights/customer-stories'
              },
              readOnly: false,
            },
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
                ReferenceArrayWithFeatured('featuredClient', 'client', 3, 6, 'hasStory', true),
              ],
            }),
            SeoGeneral(),
          ],
          group: 'customerStories',
        },
        {
          name: 'resourceLibrary',
          title: 'Resource Library',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Page Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'featuredResource',
              title: 'Featured Resource',
              type: 'object',
              fields: [
                defineField({
                  name: 'Resource',
                  title: 'Resource',
                  type: 'reference',
                  to: [{ type: 'resource' }],
                }),
                Button('button'),
              ],
            }),

            defineField({
              name: 'itemsPerPage',
              title: 'Items Per Page',
              type: 'number',
            }),
            SeoGeneral(),
          ],
          group: 'resourceLibrary',
        },

        SidebarMenu(),
      ],
    },
  ],
  preview: {
    select: { locale: 'language' },
    prepare({ locale }: { locale?: string }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return { title: `Customers & Resources (${lang})` }
    },
  },
})
