import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
    anchorField,
    backgroundColorField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'customerVoiceCarouselBlock',
    title: 'Customer Voice Carousel',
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
            name: 'slides',
            title: 'Slides',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'slide',
                    title: 'Slide',
                    type: 'object',
                    fields: [
                        defineField({
                            ...Image('logo'),
                            title: 'Logo',
                        }),
                        defineField({
                            name: 'title',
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
                            name: 'stats',
                            title: 'Stats',
                            type: 'array',
                            of: [
                                defineArrayMember({
                                    name: 'stat',
                                    title: 'Stat',
                                    type: 'object',
                                    fields: [
                                        defineField({
                                            name: 'value',
                                            title: 'Value',
                                            type: 'string',
                                            validation: (Rule) =>
                                                Rule.required(),
                                        }),
                                        defineField({
                                            name: 'label',
                                            title: 'Label',
                                            type: 'string',
                                            validation: (Rule) =>
                                                Rule.required(),
                                        }),
                                    ],
                                }),
                            ],
                            validation: (Rule) => Rule.max(3),
                        }),
                        defineField({
                            name: 'storyLink',
                            title: 'Customer story link',
                            type: 'object',
                            fields: [
                                defineField({
                                    name: 'label',
                                    title: 'Link label',
                                    type: 'string',
                                }),
                                defineField({
                                    name: 'url',
                                    title: 'URL',
                                    type: 'url',
                                    validation: (Rule) =>
                                        Rule.uri({ allowRelative: true }),
                                }),
                                defineField({
                                    name: 'openInNewTab',
                                    title: 'Open in new tab',
                                    type: 'boolean',
                                    initialValue: false,
                                }),
                            ],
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
                                    hidden: ({
                                        parent,
                                    }: {
                                        parent?: { mediaType?: string }
                                    }) => parent?.mediaType !== 'image',
                                }),
                                defineField({
                                    name: 'videoUrl',
                                    title: 'Video URL',
                                    type: 'url',
                                    description:
                                        'YouTube/Vimeo URL or embed link (e.g. https://www.youtube.com/embed/VIDEO_ID).',
                                    hidden: ({
                                        parent,
                                    }: {
                                        parent?: { mediaType?: string }
                                    }) => parent?.mediaType !== 'video',
                                }),
                            ],
                            validation: (Rule) =>
                                Rule.required().custom((value) => {
                                    if (!value) return 'Media is required'
                                    if (
                                        value.mediaType === 'video' &&
                                        !value.videoUrl
                                    ) {
                                        return 'Video URL is required'
                                    }
                                    if (
                                        value.mediaType !== 'video' &&
                                        !value.image
                                    ) {
                                        return 'Image is required'
                                    }
                                    return true
                                }),
                        }),
                    ],
                }),
            ],
            validation: (Rule) => Rule.min(1).max(5),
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
                title: title || 'Customer Voice Carousel',
            }
        },
    },
})
