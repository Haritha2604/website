import { defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
    anchorField,
    backgroundColorField,
    buttonsField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'integrationNewBlock',
    title: 'Integration New Panel',
    type: 'object',
    fields: [
        anchorField,
        classNameField,
        defineField({
            name: 'heading',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3,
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
                            { title: 'Image / GIF', value: 'image' },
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
                        'MP4/WebM or embed URL (e.g. https://www.youtube.com/embed/VIDEO_ID).',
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
                        return 'Image/GIF is required'
                    }
                    return true
                }),
        }),
        buttonsField,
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
                title: title || 'Integration New Panel',
            }
        },
    },
})
