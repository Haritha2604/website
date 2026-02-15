import { defineType } from 'sanity'

import CtaPanel from 'schemas/fields/ctaPanel'
import { isUniqueWithinLanguageAt } from 'schemas/fields/isUnique'
import awardPanel from 'schemas/resources/awardPanel'
import BannerCta from 'schemas/resources/bannerCta'
import certificatePanel from 'schemas/resources/certificatePanel'
import fileType from 'schemas/resources/file'
import industryBadgesPanel from 'schemas/resources/industryBadgesPanel'
import keyNumbersPanel from 'schemas/resources/keyNumbersPanel'
import messagingPanelLanding from 'schemas/resources/messagingPanelLanding'
import ProductsServicesPanel from 'schemas/resources/ProductsServicesPanel'
import resourcePanelLanding from 'schemas/resources/resourcePanelLanding'
import ReviewBannerRavenPanel from 'schemas/resources/reviewBannerRavenPanel'
import {
    Boolean,
    Button,
    Description,
    HiddenName,
    Image,
    LandingPageVisibility,
    Language,
    Quote,
    ReferenceArrays,
    ReferenceArrayWithFeatured,
    SeoGeneral,
    TopLevelPanel,
    Wysiwyg,
} from '../fields'

export default defineType({
    name: 'landingPage',
    title: ' Landing Page',
    type: 'document',
    groups: [
        {
            name: 'main',
            title: 'About',
            default: true,
        },
        {
            name: 'outsourcing',
            title: 'Managed Services',
        },
        {
            name: 'consulting',
            title: 'Consulting',
        },
        {
            name: 'shared',
            title: 'Shared Panels',
        },
    ],
    fields: [
        Language(),
        HiddenName('Landing Page'),
        {
            name: 'main',
            title: 'ABOUT',
            type: 'object',
            fields: [
                {
                    name: 'hero',
                    title: 'Hero',
                    type: 'object',
                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'text',
                        },
                        {
                            name: 'subheading',
                            title: 'Subheading',
                            type: 'text',
                        },
                        Button('button1'),
                        Button('button2'),
                        {
                            name: 'backgroundVideo',
                            title: 'Background Video',
                            type: 'file',
                        },
                        Image('overlayImage'),
                    ],
                },
                Description(),

                {
                    name: 'logoPanel',
                    title: 'Logo Carousel Panel',
                    type: 'object',

                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'string',
                        },
                        ReferenceArrays('clientLogo', 'client'),
                        Button('button'),
                    ],
                },
                {
                    name: 'businessAreasPanelAbout',
                    title: 'Business areas panel About',
                    type: 'object',
                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'string',
                            validation: (rule) => rule.required(),
                        },
                        {
                            name: 'leftBox',
                            title: 'Left Box',
                            type: 'object',
                            fields: [
                                {
                                    name: 'heading',
                                    title: 'Heading',
                                    type: 'string',
                                },
                                Wysiwyg('content', 'content'),
                                {
                                    name: 'image',
                                    title: 'image',
                                    type: 'image',
                                },
                                Button('button'),
                            ],
                        },
                        {
                            name: 'rightBox',
                            title: 'Right Box',
                            type: 'object',
                            fields: [
                                {
                                    name: 'heading',
                                    title: 'Heading',
                                    type: 'string',
                                },
                                Wysiwyg('content', 'content'),
                                {
                                    name: 'image',
                                    title: 'image',
                                    type: 'image',
                                },
                                Button('button'),
                            ],
                        },
                    ],
                },

                TopLevelPanel('distributionPanel'),

                Boolean('hasKeyNumberPanel'),
                keyNumbersPanel(),

                Boolean('hasMessagingPanel'),
                messagingPanelLanding('messagingPanel'),

                ReferenceArrayWithFeatured(
                    'customerStories',
                    'client',
                    0,
                    3,
                    ({ document }) => ({
                        filter: 'hasStory == true && language == $lang',
                        params: { lang: document?.language },
                    }),
                ),

                Boolean('hasResourcesPanel'),
                resourcePanelLanding(),

                Boolean('hasIndustryBadgesPanel'),
                industryBadgesPanel(),

                Boolean('hasAwardPanel'),
                awardPanel(),

                {
                    name: 'investorPresentation',
                    title: 'Investor Presentation',
                    type: 'object',
                    fields: [
                        {
                            name: 'title',
                            title: 'Title',
                            type: 'string',
                        },
                        Button('videoButton'),
                        {
                            name: 'cards',
                            title: 'Cards',
                            type: 'array',
                            of: [
                                {
                                    type: 'object',
                                    fields: [
                                        {
                                            name: 'title',
                                            title: 'Title',
                                            type: 'string',
                                        },
                                        Description(),
                                        fileType('report'),
                                        Button('button'),
                                    ],
                                },
                            ],
                        },
                        Button('button'),
                    ],
                },

                Boolean('hasCertificatePanel'),
                certificatePanel(),

                Boolean('hasQuotePanel'),
                {
                    name: 'quote',
                    title: 'Quote',
                    type: 'object',
                    hidden: ({ parent }) => !parent?.hasQuotePanel,
                    fields: [
                        {
                            name: 'text',
                            title: 'Text',
                            type: 'text',
                        },
                        {
                            name: 'author',
                            title: 'Author',
                            type: 'string',
                        },
                    ],
                },

                CtaPanel(),
                SeoGeneral(),
            ],
            group: 'main',
        },
        {
            name: 'consulting',
            title: 'CONSULTING',
            type: 'object',
            fields: [
                {
                    name: 'slug',
                    title: 'Slug',
                    type: 'string',
                    readOnly: true,
                },
                {
                    name: 'hero',
                    title: 'Hero',
                    type: 'object',
                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'text',
                        },
                        {
                            name: 'subheading',
                            title: 'Subheading',
                            type: 'text',
                        },
                        Button('button1'),
                        {
                            name: 'backgroundVideo',
                            title: 'Background Video',
                            type: 'file',
                        },
                        Image('overlayImage'),
                    ],
                },
                Description(),

                Boolean('hasKeyNumberPanel'),
                keyNumbersPanel(),

                ProductsServicesPanel(),

                {
                    name: 'campaignPanel',
                    title: 'Campaign Panel',
                    type: 'object',
                    fields: [
                        {
                            name: 'cards',
                            title: 'Cards',
                            type: 'array',
                            of: [
                                {
                                    name: 'card',
                                    title: 'Card',
                                    type: 'object',
                                    fields: [
                                        {
                                            name: 'cardName',
                                            title: 'Card Name',
                                            type: 'string',
                                        },
                                        {
                                            title: 'Image',
                                            name: 'image',
                                            type: 'image',
                                            description:
                                                'Campaign panel: 526w x 345h. Nearest standard aspect ratio: 3:2. Upload: 1080 x 720',
                                        },
                                        {
                                            name: 'alt',
                                            type: 'string',
                                            title: 'Alternative text',
                                            description:
                                                'Important for SEO and accessibility.',
                                        },
                                        {
                                            name: 'title',
                                            title: 'Title',
                                            type: 'string',
                                        },
                                        {
                                            name: 'description',
                                            title: 'Description',
                                            type: 'text',
                                        },
                                        Button('button'),
                                    ],
                                },
                            ],
                        },
                    ],
                },

                ReferenceArrayWithFeatured(
                    'customerStories',
                    'client',
                    0,
                    3,
                    ({ document }) => ({
                        filter: 'hasStory == true && language == $lang',
                        params: { lang: document?.language },
                    }),
                ),
                ReferenceArrays('selectedCustomers', 'client', 0, 12),

                Boolean('hasResourcesPanel'),
                resourcePanelLanding(),

                Boolean('hasReviewBannerRavenPanel'),
                ReviewBannerRavenPanel(),

                Boolean('hasIndustryBadgesPanel'),
                industryBadgesPanel(),

                Boolean('hasAwardPanel'),
                awardPanel(),

                Boolean('hasCertificatePanel'),
                certificatePanel(),

                {
                    name: 'bottomText',
                    title: 'Want to  know more',
                    type: 'object',
                    fields: [
                        {
                            name: 'topText',
                            title: 'Top Text',
                            type: 'text',
                        },
                        {
                            name: 'bottomText',
                            title: 'Bottom Text',
                            type: 'object',
                            fields: [
                                {
                                    name: 'text',
                                    title: 'Text',
                                    type: 'text',
                                },
                                {
                                    name: 'linkPage1',
                                    title: 'Link Page 1',
                                    type: 'string',
                                },
                                {
                                    name: 'slugPage1',
                                    title: 'Slug Page 1',
                                    type: 'slug',
                                    options: {
                                        isUnique: isUniqueWithinLanguageAt(
                                            'wantToKnowMore.bottomText.slugPage1',
                                        ),
                                    },
                                },
                                {
                                    name: 'linkPage2',
                                    title: 'Link Page 2',
                                    type: 'string',
                                },
                                {
                                    name: 'slugPage2',
                                    title: 'Slug Page 2',
                                    type: 'slug',
                                    options: {
                                        isUnique: isUniqueWithinLanguageAt(
                                            'wantToKnowMore.bottomText.slugPage2',
                                        ),
                                    },
                                },
                            ],
                        },
                    ],
                },

                CtaPanel(),
                SeoGeneral(),
            ],
            group: 'consulting',
        },
        {
            name: 'outsourcing',
            title: 'MANAGED SERVICES',
            type: 'object',
            fields: [
                {
                    name: 'hero',
                    title: 'Hero',
                    type: 'object',
                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'text',
                        },
                        {
                            name: 'subheading',
                            title: 'Subheading',
                            type: 'text',
                        },
                        Button('button1'),
                        {
                            name: 'backgroundVideo',
                            title: 'Background Video',
                            type: 'file',
                        },
                        Image('overlayImage'),
                    ],
                },
                Description(),

                {
                    name: 'logoPanel',
                    title: 'Logo Carousel Panel',
                    type: 'object',

                    fields: [
                        {
                            name: 'heading',
                            title: 'Heading',
                            type: 'string',
                        },
                        ReferenceArrays('clientLogo', 'client'),
                        Button('button'),
                    ],
                },

                ProductsServicesPanel(),

                {
                    name: 'peopleHubPanel',
                    title: 'PeopleHub Panel',
                    type: 'object',
                    fields: [BannerCta()],
                },

                ReferenceArrayWithFeatured(
                    'customerStories',
                    'client',
                    0,
                    3,
                    ({ document }) => ({
                        filter: 'hasStory == true && language == $lang',
                        params: { lang: document?.language },
                    }),
                ),

                Boolean('hasKeyNumberPanel'),
                keyNumbersPanel(),

                Boolean('hasResourcesPanel'),
                resourcePanelLanding(),

                Boolean('hasReviewBannerRavenPanel'),
                ReviewBannerRavenPanel(),

                Boolean('hasIndustryBadgesPanel'),
                industryBadgesPanel(),

                Boolean('hasAwardPanel'),
                awardPanel(),

                {
                    name: 'bottomText',
                    title: 'Want to know more',
                    type: 'object',
                    fields: [
                        {
                            name: 'topText',
                            title: 'Top Text',
                            type: 'text',
                        },
                        {
                            name: 'bottomText',
                            title: 'Bottom Text',
                            type: 'object',
                            fields: [
                                {
                                    name: 'text',
                                    title: 'Text',
                                    type: 'text',
                                },
                                {
                                    name: 'linkPage1',
                                    title: 'Link Page 1',
                                    type: 'string',
                                },
                                {
                                    name: 'slugPage1',
                                    title: 'Slug Page 1',
                                    type: 'slug',
                                    options: {
                                        isUnique: isUniqueWithinLanguageAt(
                                            'wantToKnowMore.bottomText.slugPage1',
                                        ),
                                    },
                                },
                                {
                                    name: 'linkPage2',
                                    title: 'Link Page 2',
                                    type: 'string',
                                },
                                {
                                    name: 'slugPage2',
                                    title: 'Slug Page 2',
                                    type: 'slug',
                                    options: {
                                        isUnique: isUniqueWithinLanguageAt(
                                            'wantToKnowMore.bottomText.slugPage2',
                                        ),
                                    },
                                },
                            ],
                        },
                    ],
                },

                CtaPanel(),
                SeoGeneral(),
            ],
            group: 'outsourcing',
        },
        {
            name: 'shared',
            title: 'SHARED PANELS',
            type: 'object',
            fields: [
                {
                    name: 'newsVisibility',
                    title: 'News Visibility',
                    type: 'object',
                    fields: [LandingPageVisibility()],
                },

                Quote(),

                {
                    name: 'sponsorshipsPanel',
                    title: 'Career and sponsorships Panel',
                    type: 'object',
                    fields: [
                        LandingPageVisibility(),
                        {
                            name: 'careerPanel',
                            title: 'Career Panel',
                            type: 'object',
                            fields: [
                                Image('image'),
                                {
                                    name: 'title',
                                    title: 'Title',
                                    type: 'string',
                                },
                                Description(),
                                Button('button'),
                            ],
                        },
                        ReferenceArrays(
                            'sponsors',
                            'sponsor',
                            0,
                            2,
                            false,
                            false,
                            ({ document }) => ({
                                filter: 'language == $lang',
                                params: {
                                    lang: document?.language,
                                },
                            }),
                        ),
                    ],
                },
                SeoGeneral(),
            ],
            group: 'shared',
        },
    ],
    preview: {
        select: {
            name: 'name',
            locale: 'language',
        },
        prepare: ({ name, locale }) => {
            const localeNames = {
                en: 'English',
                de: 'German',
                pl: 'Polish',
            }
            return {
                title: `${name} (${localeNames[locale as keyof typeof localeNames] || locale})`,
            }
        },
    },
})
