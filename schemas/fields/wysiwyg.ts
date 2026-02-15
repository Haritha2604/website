import { BlockquoteIcon, PlayIcon } from '@sanity/icons'
import { defineArrayMember, defineField } from 'sanity'
import GridType from './editor/gridType'
import tableSchema from './editor/table'

import Ingress from '../../components/WysiwygStyles/Ingress'
import HeadingFive from '../../components/WysiwygStyles/HeadingFive'
import HeadingFour from '../../components/WysiwygStyles/HeadingFour'
import HeadingSix from '../../components/WysiwygStyles/HeadingSix'
import MainTextBigRegular from '../../components/WysiwygStyles/MainTextBigRegular'
import Title from '../../components/WysiwygStyles/Title'
import TitleMediumBold from '../../components/WysiwygStyles/TitleMediumBold'
import TitleSmallBold from '../../components/WysiwygStyles/TitleSmallBold'
import { buttonsField } from '../blocks/shared/baseFields'

export default function Wysiwyg(name: string, title: string, group?: string) {
  const fieldDefinition = defineField({
    name: name,
    title: title,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        options: {
          spellCheck: true,
        },
        styles: [
          {
            title: 'Heading XL (h1)',
            value: 'title',
            component: Title,
          },
          {
            title: 'Heading LG (h2)',
            value: 'title_medium_bold',
            component: TitleMediumBold,
          },
          {
            title: 'Heading MD (h3 – use for table of content)',
            value: 'title_small_bold',
            component: TitleSmallBold,
          },
          {
            title: 'Heading SM (h4)',
            value: 'heading_four',
            component: HeadingFour,
          },
          {
            title: 'Heading XS (h5)',
            value: 'heading_five',
            component: HeadingFive,
          },
          {
            title: 'Heading XXS (h6)',
            value: 'heading_six',
            component: HeadingSix,
          },
          {
            title: 'Ingress (lead paragraph)',
            value: 'ingress',
            component: Ingress,
          },

          {
            title: 'Body LG (paragraph)',
            value: 'main_text_big_regular',
            component: MainTextBigRegular,
          },
          {
            title: 'Body (normal paragraph)',
            value: 'normal',
          },
        ],
        marks: {
          decorators: [
            { title: 'Strong', value: 'strong' },
            { title: 'Emphasis', value: 'em' },
            { title: 'Underline', value: 'underline' },
            { title: 'Strike', value: 'strike-through' },
            { title: 'Code', value: 'code' },
          ],
          annotations: [
            {
              name: 'link',
              type: 'object',
              title: 'Link',
              fields: [
                {
                  name: 'href',
                  type: 'url',
                  title: 'URL',
                  validation: (Rule) =>
                    Rule.uri({
                      scheme: ['http', 'https', 'mailto', 'tel'],
                      allowRelative: true,
                    }),
                },
                {
                  title: 'Open in new tab',
                  name: 'blank',
                  type: 'boolean',
                  initialValue: false,
                },
              ],
            },
          ],
        },
        validation: (Rule) =>
          Rule.custom((blocks) => {
            if (!Array.isArray(blocks)) return true
            const h1Count = blocks.filter(
              (block: any) => block?._type === 'block' && block.style === 'title',
            ).length
            return h1Count > 1 ? 'Use only one h1 (Heading XL) per entry.' : true
          }).warning(),
        lists: [
          { title: 'Bullet', value: 'bullet' },
          { title: 'Numbered', value: 'number' },
          { title: 'check mark', value: 'checkMark' },
        ],
      }),
      defineArrayMember({
        type: 'image',
        fields: [
          {
            name: 'link',
            type: 'url',
            title: 'Link',
            description: 'Make the image a link (optional).',
            validation: (Rule) =>
              Rule.uri({
                scheme: ['http', 'https', 'mailto', 'tel'],
                allowRelative: true,
              }),
          },
          {
            name: 'alt',
            type: 'string',
            title: 'Alternative text',
            description: 'Important for SEO and accessibility.',
          },
        ],
      }),

      defineArrayMember({
        ...GridType,
        preview: {
          select: {
            title: 'title',
            image: 'image',
            items: 'items',
          },
          prepare(selection) {
            const { items } = selection
            return {
              title: `Grid with ${items?.length || 0} items`,
              media: selection.image,
            }
          },
        },
      }),

      defineArrayMember(
        defineField({
          name: 'youtube',
          type: 'object',
          title: 'YouTube Embed',
          icon: PlayIcon,
          fields: [
            defineField({
              name: 'url',
              type: 'url',
              title: 'YouTube video URL',
              placeholder: 'Enter YouTube video embed URL',
            }),
          ],
        }),
      ),

      defineArrayMember(tableSchema),

      defineArrayMember({
        name: 'htmlTag',
        title: 'HTML Tag',
        type: 'object',
        fields: [
          {
            name: 'html',
            title: 'HTML',
            type: 'text',
            rows: 3,
            description: 'Paste trusted HTML only.',
          },
        ],
        preview: {
          select: {
            html: 'html',
          },
          prepare({ html }) {
            const text = typeof html === 'string' ? html.trim() : ''
            return {
              title: 'HTML Tag',
              subtitle: text ? text.slice(0, 80) : 'No HTML provided',
            }
          },
        },
      }),

      defineArrayMember({
        name: 'testimonial',
        title: 'Testimonial',
        type: 'object',
        icon: BlockquoteIcon,
        fields: [
          {
            name: 'quote',
            title: 'Quote',
            type: 'text',
            validation: (Rule) => Rule.required(),
          },
          {
            name: 'author',
            title: 'Author',
            type: 'string',
          },
          {
            name: 'role',
            title: 'Role',
            type: 'string',
          },
        ],
        preview: {
          select: {
            title: 'quote',
            subtitle: 'author',
          },
        },
      }),
      defineArrayMember({
        name: 'simpleCtaPanel',
        title: 'Simple CTA Panel',
        type: 'object',
        fields: [
          defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
          }),
          defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
          }),
          buttonsField,
          defineField({
            name: 'variant',
            title: 'Layout',
            type: 'string',
            options: {
              list: [
                { title: 'Standard', value: 'standard' },
                {
                  title: 'Wide banner (full width)',
                  value: 'wide',
                },
              ],
              layout: 'radio',
              direction: 'horizontal',
            },
            initialValue: 'standard',
          }),
          defineField({
            name: 'background',
            title: 'Background',
            type: 'string',
            options: {
              list: [
                { title: 'Light', value: 'light' },
                { title: 'Dark', value: 'dark' },
              ],
              layout: 'radio',
              direction: 'horizontal',
            },
            initialValue: 'light',
            validation: (Rule) => Rule.required(),
          }),
        ],
        preview: {
          select: {
            title: 'title',
            button: 'buttons.0.label',
            legacyButton: 'cta.label',
          },
          prepare: ({ title, button, legacyButton }) => ({
            title: title || 'CTA Panel',
            subtitle: button || legacyButton ? `Button: ${button || legacyButton}` : 'No CTA set',
          }),
        },
      }),
    ],
  })

  return group ? { ...fieldDefinition, group: group } : fieldDefinition
}
