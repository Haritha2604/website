import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'

import {
    anchorField,
    backgroundColorField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'whoWeServeScrollBlock',
    title: 'Who We Serve Scroll',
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
                            ...Image('icon'),
                            title: 'Icon',
                        }),
                        defineField({
                            ...Image('image'),
                            title: 'Image',
                        }),
                        defineField({
                            name: 'title',
                            title: 'Title',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'tag',
                            title: 'Tag',
                            type: 'string',
                        }),
                        defineField({
                            name: 'link',
                            title: 'Link',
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
                    ],
                }),
            ],
            validation: (Rule) => Rule.min(1),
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
                title: title || 'Who We Serve Scroll',
            }
        },
    },
})
