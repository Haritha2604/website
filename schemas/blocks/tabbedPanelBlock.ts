import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import Wysiwyg from 'schemas/fields/wysiwyg'

import {
    anchorField,
    backgroundColorField,
    buttonsField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'tabbedPanelBlock',
    title: 'Tabbed Panel Block',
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
            name: 'tabs',
            title: 'Tabs',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'tabItem',
                    title: 'Tab',
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'label',
                            title: 'Tab label',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'title',
                            title: 'Title',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        Wysiwyg('body', 'Body'),
                        defineField({
                            name: 'bullets',
                            title: 'Bullet points',
                            type: 'array',
                            of: [
                                defineArrayMember({
                                    type: 'string',
                                    name: 'bullet',
                                    title: 'Bullet',
                                }),
                            ],
                            options: { layout: 'tags' },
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
                title: title || 'Tabbed Panel Block',
            }
        },
    },
})
