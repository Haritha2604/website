import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import fileType from 'schemas/resources/file'
import GeneralArticle from 'schemas/templates/generalArticle'

import {
  Button,
  Description,
  Image,
  Name,
  ReadonlySlug,
  Reference,
  ReferenceArrays,
  SeoGeneral,
  SidebarMenu,
  Title,
  Wysiwyg,
} from '../fields'

export default defineType({
  name: 'investors',
  title: 'Investors',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'investorsRelation',
      title: 'Investors Landing Page',
    },
    {
      name: 'announcements',
      title: 'Announcements',
    },
    {
      name: 'shareholderCenter',
      title: 'Shareholder Center',
    },
    {
      name: 'irContact',
      title: 'IR Contact',
    },
  ],
  fields: [
    ReadonlySlug('slug'),
    {
      name: 'investorsRelation',
      title: 'Investors Landing Page',
      type: 'object',
      groups: [
        {
          name: 'sidebarMenu',
          title: 'Sidebar Menu',
        },
      ],
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        Name(),
        ReadonlySlug('slug'),
        {
          name: 'heroObject',
          title: 'Hero Object',
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            Description(),
            Button('button'),
            Image(),
            {
              name: 'upcomingEvents',
              title: 'Upcoming Events',
              type: 'object',
              fields: [
                {
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                },
                Reference('event', 'event'),
                Button('button'),
              ],
            },
            ReferenceArrays('events', 'event'),
          ],
        },
        {
          name: 'announcementSection',
          title: 'Announcement Section',
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            Button('button'),
          ],
        },
        {
          name: 'investorPresentation',
          title: 'Investor Presentation',
          type: 'object',
          fields: [
            {
              name: 'title',
              title: 'Title',
              type: 'string',
            },
            Button('videoButton'),
            {
              name: 'cards',
              title: 'Cards',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'title',
                      title: 'Title',
                      type: 'string',
                    },
                    Description(),
                    fileType('report'),
                    Button('button'),
                  ],
                },
              ],
            },
            Button('button'),
          ],
        },
        SidebarMenu(),
        SeoGeneral(),
      ],
      group: 'investorsRelation',
    },
    {
      name: 'announcements',
      title: 'Company Announcements',
      type: 'object',
      fields: [
        {
          name: 'name',
          title: 'Name',
          type: 'string',
        },
        ReadonlySlug('slug'),
        {
          name: 'itemsPerPage',
          title: 'Announcements Per Page',
          type: 'number',
        },
        Title(),
        ReferenceArrays('people', 'person'),
        SeoGeneral(),
      ],
      group: 'announcements',
    },
    {
      name: 'shareHolderCenter',
      type: 'object',
      title: 'Shareholder Center',
      group: 'shareholderCenter',
      groups: [
        {
          name: 'primaryInsiders',
          title: 'Primary Insiders',
          default: true,
        },
        {
          name: 'generalMeetings',
          title: 'General Meetings',
        },
        {
          name: 'dividends',
          title: 'Dividends',
        },
        {
          name: 'analystCoverage',
          title: 'Analyst Coverage',
        },
        {
          name: 'shareRegistrarAndAdvisors',
          title: 'Share Registrar and Advisors',
        },
        {
          name: 'sidebarMenu',
          title: 'Sidebar Menu',
        },
      ],
      fields: [
        Name(),
        ReadonlySlug('slug'),
        Title(),
        {
          name: 'primaryInsiders',
          title: 'Primary Insiders',
          group: 'primaryInsiders',
          type: 'object',
          fields: [
            {
              name: 'externalLink',
              title: 'External Link',
              type: 'url',
            },
          ],
        },
        GeneralArticle('generalMeetings', 'generalMeetings'),
        GeneralArticle('dividends', 'dividends'),
        GeneralArticle('analystCoverage', 'analystCoverage'),
        GeneralArticle('shareRegisterAndAdvisors', 'shareRegistrarAndAdvisors'),
        SidebarMenu(),
        SeoGeneral(),
      ],
    },
    {
      name: 'irContact',
      title: 'IR Contact',
      type: 'object',
      group: 'irContact',
      fields: [
        Title(),
        Name(),
        ReadonlySlug('slug'),
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
        },
        {
          name: 'subHeading',
          title: 'Subheading',
          type: 'string',
        },
        Wysiwyg('description', 'Description'),
        {
          name: 'topText',
          title: 'Top Text',
          type: 'string',
        },
        {
          name: 'bottomText',
          title: 'Bottom Text',
          type: 'text',
        },
        {
          name: 'image',
          title: 'Image',
          type: 'image',
        },
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for SEO and accessibility.',
        },

        {
          name: 'formId',
          title: 'Form ID',
          type: 'string',
          description: 'HubSpot form ID. Default: "a23b556c-fc91-4b2f-bff9-9a5a60f74949"',
        },
        SeoGeneral(),
      ],
    },
  ],
  preview: {
    prepare() {
      const title = 'Investors'
      return {
        title,
      }
    },
  },
})
