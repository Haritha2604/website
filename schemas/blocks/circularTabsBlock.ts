import { defineArrayMember, defineField, defineType } from 'sanity'

import Image from 'schemas/fields/Image'
import Wysiwyg from 'schemas/fields/wysiwyg'

import {
    anchorField,
    backgroundColorField,
    classNameField,
    includeAnimationField,
} from './shared/baseFields'

export default defineType({
    name: 'circularTabs',
    title: 'Circular Tabs',
    type: 'object',
    fields: [
        anchorField,
        defineField({
            ...includeAnimationField,
            title: 'Auto rotate',
            description: 'Enable auto-rotation and slide animations.',
            initialValue: true,
        }),
        classNameField,
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
        }),
        defineField({
            name: 'subheading',
            title: 'Subheading',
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
                            title: 'Left label',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'title',
                            title: 'Content title',
                            type: 'string',
                            validation: (Rule) => Rule.required(),
                        }),
                        Wysiwyg('body', 'Body'),
                        defineField({
                            ...Image('image'),
                            validation: (Rule) => Rule.required(),
                        }),
                    ],
                }),
            ],
            validation: (Rule) => Rule.min(2).max(6),
        }),
        defineField({
            ...backgroundColorField,
            initialValue: '#0c225f',
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            count: 'tabs.length',
        },
        prepare({ title, count }) {
            return {
                title: title || 'Circular Tabs',
                subtitle: `${count || 0} tabs`,
            }
        },
    },
})
