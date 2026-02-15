import { defineArrayMember, defineField, defineType } from 'sanity'

import {
    anchorField,
    classNameField,
    includeAnimationField,
} from './shared/baseFields'

const includeAnimationFieldDefaultOn = {
    ...includeAnimationField,
    initialValue: true,
}

export default defineType({
    name: 'keyNumberPanelBlock',
    title: 'Key Number Panel Block',
    type: 'object',
    fields: [
        anchorField,
        includeAnimationFieldDefaultOn,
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
            name: 'cards',
            title: 'Cards',
            type: 'array',
            of: [
                defineArrayMember({
                    name: 'keyNumberCard',
                    title: 'Card',
                    type: 'object',
                    fields: [
                        defineField({
                            name: 'value',
                            title: 'Value',
                            type: 'number',
                            validation: (Rule) => Rule.required(),
                        }),
                        defineField({
                            name: 'suffix',
                            title: 'Suffix',
                            type: 'string',
                            description:
                                'Optional text that appears right after the number (e.g., +, M).',
                        }),
                        defineField({
                            name: 'description',
                            title: 'Description',
                            type: 'text',
                            rows: 2,
                        }),
                    ],
                    preview: {
                        select: {
                            label: 'label',
                            value: 'value',
                        },
                        prepare({
                            label,
                            value,
                        }: {
                            label?: string
                            value?: number
                        }) {
                            return {
                                title: label || 'Card',
                                subtitle:
                                    value !== undefined
                                        ? `${value}`
                                        : 'No value',
                            }
                        },
                    },
                }),
            ],
            validation: (Rule) =>
                Rule.required()
                    .min(1)
                    .error(
                        'At least one card is required for the key number panel.',
                    ),
        }),
    ],
    preview: {
        select: {
            title: 'heading',
            count: 'cards.length',
        },
        prepare({ title, count }: { title?: string; count?: number }) {
            return {
                title: title || 'Key number panel',
                subtitle: `${count ?? 0} cards`,
            }
        },
    },
})
