import { defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
    anchorField,
    backgroundColorField,
    buttonsField,
    classNameField,
    themeField,
} from './shared/baseFields'

export default defineType({
    name: 'heroPanelBlock',
    title: 'Hero Panel Block',
    type: 'object',
    fields: [
        anchorField,
        classNameField,
        defineField({
            ...themeField,
            initialValue: 'dark',
        }),
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'body',
            title: 'Body',
            type: 'text',
            rows: 3,
        }),
        buttonsField,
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
                title: title || 'Hero Panel Block',
            }
        },
    },
})
