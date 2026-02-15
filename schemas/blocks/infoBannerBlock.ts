import { defineField, defineType } from 'sanity'
import { anchorField, classNameField, themeField } from './shared/baseFields'

export default defineType({
  name: 'infoBannerBlock',
  title: 'Info Banner Block',
  type: 'object',
  fields: [
    anchorField,
    classNameField,
    defineField({
      ...themeField,
      title: 'Color Theme',
      options: {
        list: [
          { title: 'Dark (White text on Dark Blue)', value: 'dark' },
          {
            title: 'Light (Dark text on Light Blue)',
            value: 'light',
          },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'dark',
    }),
    defineField({
      name: 'text',
      title: 'Banner Text',
      type: 'string',
      description: 'Main banner text.',
    }),
    defineField({
      name: 'subtext',
      title: 'Sub Text',
      type: 'string',
      description: 'Optional emphasized line below main text.',
    }),
  ],
  preview: {
    select: {
      title: 'subtext',
      theme: 'theme',
    },
    prepare({ title, theme }) {
      return {
        title: title ? `Banner: ${title}` : 'Info Banner',
        subtitle: theme === 'light' ? 'Light mode' : 'Dark mode',
      }
    },
  },
})
