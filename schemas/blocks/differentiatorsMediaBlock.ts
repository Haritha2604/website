import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
    anchorField,
    backgroundColorField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'differentiatorsMediaBlock',
    title: 'Differentiators Media Block',
    type: 'object',
    fields: [
        anchorField,
        classNameField,
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'media',
            title: 'Media',
            type: 'object',
            fields: [
                defineField({
                    name: 'mediaType',
                    title: 'Media type',
                    type: 'string',
                    options: {
                        list: [
                            { title: 'Image', value: 'image' },
                            { title: 'Video', value: 'video' },
                        ],
                        layout: 'radio',
                        direction: 'horizontal',
                    },
                    initialValue: 'image',
                }),
                defineField({
                    ...Image('image'),
                    hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
                        parent?.mediaType !== 'image',
                }),
                defineField({
                    name: 'videoUrl',
                    title: 'Video URL',
                    type: 'url',
                    description:
                        'YouTube/Vimeo URL or embed link (e.g. https://www.youtube.com/embed/VIDEO_ID).',
                    hidden: ({ parent }: { parent?: { mediaType?: string } }) =>
                        parent?.mediaType !== 'video',
                }),
            ],
            validation: (Rule) =>
                Rule.required().custom((value) => {
                    if (!value) return 'Media is required'
                    if (value.mediaType === 'video' && !value.videoUrl) {
                        return 'Video URL is required'
                    }
                    if (value.mediaType !== 'video' && !value.image) {
                        return 'Image is required'
                    }
                    return true
                }),
        }),
        defineField({
            name: 'cards',
            title: 'Cards',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'card',
                    title: 'Card',
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'icon',
                            title: 'Icon (default)',
                            type: 'image',
                            options: { hotspot: true },
                        }),
                        defineField({
                            name: 'iconHover',
                            title: 'Icon (hover)',
                            type: 'image',
                            options: { hotspot: true },
                        }),
                        defineField({
                            name: 'title',
                            title: 'Title',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'body',
                            title: 'Body',
                            type: 'text',
                            rows: 3,
                        }),
                        defineField({
                            name: 'background',
                            title: 'Card background',
                            type: 'string',
                            description:
                                'Hex or token (e.g. #F5F4F7 or bg-white).',
                        }),
                        defineField({
                            name: 'hoverBackground',
                            title: 'Card hover background',
                            type: 'string',
                            description: 'Hex or token (e.g. #005BAA).',
                        }),
                    ],
                }),
            ],
            validation: (Rule) => Rule.min(2),
        }),
        backgroundColorField,
        defineField({
            name: 'backgroundImage',
            title: 'Background image',
            type: 'image',
            options: { hotspot: true },
        }),
    ],
    preview: {
        select: {
            title: 'heading',
        },
        prepare({ title }) {
            return {
                title: title || 'Differentiators Media Block',
            }
        },
    },
})
