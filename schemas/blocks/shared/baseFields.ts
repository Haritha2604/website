import { defineArrayMember, defineField } from 'sanity'

export const anchorField = defineField({
  name: 'anchorId',
  title: 'Anchor ID',
  type: 'string',
  description: 'Optional ID for in-page navigation (e.g. "pricing"). Must be unique per page.',
})

export const includeAnimationField = defineField({
  name: 'includeAnimation',
  title: 'Include animation',
  type: 'boolean',
  description: 'Enable block-specific animations (e.g. floating avatars, text transitions).',
  initialValue: false,
})

const buttonFields = [
  defineField({
    name: 'label',
    title: 'Label',
    type: 'string',
    validation: (Rule) => Rule.required(),
  }),
  defineField({
    name: 'href',
    title: 'Link',
    type: 'string',
  }),
  defineField({
    name: 'style',
    title: 'Style',
    type: 'string',
    initialValue: 'primary',
    options: {
      layout: 'radio',
      direction: 'horizontal',
      list: [
        { title: 'Primary', value: 'primary' },
        { title: 'Secondary', value: 'secondary' },
        { title: 'Link', value: 'link' },
      ],
    },
  }),
  defineField({
    name: 'isExternal',
    title: 'Open in new tab',
    type: 'boolean',
    initialValue: false,
  }),
  defineField({
    name: 'openPopup',
    title: 'Open popup',
    type: 'boolean',
    initialValue: false,
    description: 'If enabled, clicking the button opens a popup instead of navigating.',
  }),
  defineField({
    name: 'popup',
    title: 'Popup content',
    type: 'object',
    hidden: ({ parent }: { parent?: { openPopup?: boolean } }) => !parent?.openPopup,
    fields: [
      defineField({
        name: 'title',
        title: 'Popup title',
        type: 'string',
      }),
      defineField({
        name: 'description',
        title: 'Popup description',
        type: 'text',
      }),
      defineField({
        name: 'type',
        title: 'Popup type',
        type: 'string',
        options: {
          list: [
            { title: 'HubSpot form', value: 'hubspotForm' },
            { title: 'YouTube embed', value: 'youtube' },
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
      }),
      defineField({
        name: 'hubspotFormId',
        title: 'HubSpot form ID',
        type: 'string',
        hidden: ({ parent }: { parent?: { type?: string } }) => parent?.type !== 'hubspotForm',
      }),
      defineField({
        name: 'embedUrl',
        title: 'YouTube embed URL',
        type: 'url',
        description: 'Use the embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID).',
        hidden: ({ parent }: { parent?: { type?: string } }) => parent?.type !== 'youtube',
      }),
      defineField({
        name: 'image',
        title: 'Popup image',
        type: 'image',
        options: { hotspot: true },
        fields: [
          defineField({
            name: 'alt',
            title: 'Alt text',
            type: 'string',
          }),
        ],
      }),
      defineField({
        name: 'thankYouMessage',
        title: 'Thank you message',
        type: 'text',
        rows: 3,
        description: 'Optional note shown after form submit or below the embed.',
      }),
      defineField({
        name: 'thankYouBehavior',
        title: 'After submit',
        type: 'string',
        options: {
          list: [
            { title: 'Show thank you message', value: 'message' },
            {
              title: 'Redirect to thank you page',
              value: 'redirect',
            },
            {
              title: 'Download file',
              value: 'download',
            },
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
        initialValue: 'message',
        description: 'Choose whether to show a message or redirect after submit.',
      }),
      defineField({
        name: 'thankYouRedirectUrl',
        title: 'Thank you page URL',
        type: 'url',
        description: 'URL to redirect to after the form is submitted.',
        hidden: ({ parent }: { parent?: { thankYouBehavior?: string } }) =>
          parent?.thankYouBehavior !== 'redirect',
      }),
      defineField({
        name: 'thankYouDownloadUrl',
        title: 'Download URL',
        type: 'url',
        description: 'File link to download automatically after the form is submitted.',
        hidden: ({ parent }: { parent?: { thankYouBehavior?: string } }) =>
          parent?.thankYouBehavior !== 'download',
      }),
    ],
  }),
]

export const buttonsField = defineField({
  name: 'buttons',
  title: 'Buttons',
  type: 'array',
  of: [
    defineArrayMember({
      name: 'builderButton',
      type: 'object',
      title: 'Button',
      fields: buttonFields,
    }),
  ],
  validation: (Rule) => Rule.max(3),
})

export const backgroundColorField = defineField({
  name: 'background',
  title: 'Background',
  type: 'string',
  description: 'Optional Tailwind or hex colour token (e.g. #004f9e)',
})

export const classNameField = defineField({
  name: 'className',
  title: 'Custom className',
  type: 'string',
  description: 'Optional CSS class for the section wrapper (e.g. "mt-8" or "bg-darkest_blue").',
})

export const themeField = defineField({
  name: 'theme',
  title: 'Theme',
  type: 'string',
  options: {
    list: [
      { title: 'Dark', value: 'dark' },
      { title: 'Light', value: 'light' },
    ],
    layout: 'radio',
    direction: 'horizontal',
  },
  initialValue: 'light',
})
