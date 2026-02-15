import { defineArrayMember, defineField, defineType } from 'sanity'

import {
    anchorField,
    backgroundColorField,
    classNameField,
} from './shared/baseFields'

export default defineType({
    name: 'industryBadgesBlock',
    title: 'Industry Badges',
    type: 'object',
    fields: [
        anchorField,
        classNameField,
        backgroundColorField,
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'badges',
            title: 'Badges',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'badge',
                    title: 'Badge',
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'image',
                            title: 'Badge Image',
                            type: 'image',
                        }),
                        defineField({
                            name: 'alt',
                            title: 'Alternative text',
                            type: 'string',
                            description: 'Important for SEO and accessibility.',
                        }),
                    ],
                }),
            ],
            validation: (Rule) => Rule.min(1),
        }),
    ],
    preview: {
        select: {
            title: 'title',
            badges: 'badges',
        },
        prepare({ title, badges }) {
            const count = Array.isArray(badges) ? badges.length : 0
            return {
                title: title || 'Industry badges',
                subtitle: `${count} badge${count === 1 ? '' : 's'}`,
            }
        },
    },
})
