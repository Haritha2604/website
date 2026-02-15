import { defineField } from 'sanity'

export default function industryBadgesPanel() {
    return defineField({
        name: 'industryBadgesPanel',
        title: 'Industry Badges Panel',
        type: 'object',
        hidden: ({ parent }) => !parent?.hasIndustryBadgesPanel,
        fields: [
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
                    {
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
                                description:
                                    'Important for SEO and accessibility.',
                            }),
                        ],
                    },
                ],
            }),
        ],
    })
}
