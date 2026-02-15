import type { PortableTextBlock } from '@portabletext/types'
import type { ImageAsset } from '@sanity/types'

import { CisionAnnouncements, Release } from './CisionTypes'

export type GroupsType = {
    slug: string
    title?: string
    name?: string
    navigationType: 'internal' | 'external'
}

export type SidebarMenu = {
    title: string
    menu: {
        title: string
        slug: string
    }[]
}
export type ButtonVariant =
    | 'primary'
    | 'secondary'
    | 'investor'
    | 'footer'
    | 'customerStories'
    | 'navbar'
    | 'consulting'
    | 'relatedContent'
    | 'investor'
    | 'webinar'
    | 'switch'
    | 'normal'
    | 'previousPost'
    | 'category'
    | 'relatedContentLarge'

export interface ButtonProps {
    variant?: ButtonVariant
    bgColor?: string
    textColor?: 'main_text' | 'white' | 'dark_blue' | 'darkest_blue'
    text: string
    ariaLabel?: string
    disabled?: boolean
    onClick?: () => void
    submit?: boolean
    link?: string
    active?: boolean
    svgName?: string
    isExternal?: boolean
}

export type ButtonType = {
    text: {
        linkLeadText: string
        customText: string
    }
    link: string
}

export type BuilderPopupType = 'hubspotForm' | 'youtube'

export interface BuilderButtonPopup {
    title?: string
    description?: string
    type?: BuilderPopupType
    hubspotFormId?: string
    embedUrl?: string
    image?: image
    thankYouMessage?: string
    thankYouBehavior?: 'message' | 'redirect' | 'download'
    thankYouRedirectUrl?: string
    thankYouDownloadUrl?: string
}

export interface BuilderButton {
    _key?: string
    label: string
    href?: string
    style?: 'primary' | 'secondary' | 'link'
    isExternal?: boolean
    openPopup?: boolean
    popup?: BuilderButtonPopup
}
export enum CtaVariant {
    bannerCta = 'bannerCta',
    productCta = 'productCta',
    careerCta = 'careerCta',
    globalCta = 'globalCta',
}
export interface NewsListProps {
    name: string
    itemsPerPage: number
    title: string
    people: Person[]
    seo: Seo
}

export interface Blog {
    _type: string
    _id: string
    title: string
    subtitle: string
    heroImage: {
        url: string
        image: image
        alt: string
    }
    slug: string
    blogCategorySilo?: 'managed-services' | 'consulting' | 'branding'
    previewLink?: string
    date: string
    person: Person
    description: string
    mainContent: PortableTextBlock
    textContent?: string
    characterCount?: number
    categories: {
        _id: string
        name: string
        slug: string
    }
    tags: {
        _id: string
        tagName: string
        slug: string
    }[]
    faq?: {
        title?: string
        items?: {
            question: string
            answer: string
        }[]
    }
    mostPopularBlogs?: {
        title: string
        popularBlog: {
            _id: string
            blog: Blog
            button: ButtonType
        }[]
    }
    signUpForm?: {
        title: string
        formId: string
    }
    downloadForm?: {
        title?: string
        description?: string
        image?: any
        alt?: string
        formId?: string
    }
    writers: {
        _id: string
        title: string
        jobTitle: string
        content: PortableTextBlock
        image?: string
        alt?: string
        link?: string
        buttonLinkedin: ButtonType
        buttonArticles: ButtonType
    }[]
    hasRelatedContentPanel: boolean
    relatedContentPanel: RelatedContentPanelTypes
    hasMainOverviewPanelVersionTwo: boolean
    alternativeOverview: {
        image: string
        heading: string
        description: string
        button: ButtonType
    }
    relatedBlogs: Blog[]
    landingPageDescription: string
    seo?: Seo
    ctaPanel: CtaPanelType
    _updatedAt: string | number | Date
}

export type Seo = {
    title: string
    description: string
    image: ImageAsset
    canonicalUrl: string
    robots?: string
    schemajson?: string | string[]
    customStyle?: string
    customScript?: string
    alternateLocales?: { hrefLang: string; href: string }[]
}
export interface PageType {
    _id: string
    title?: string
    subtitle?: string
    slug: string
    sections?: Section[]
    date?: string
    person?: Person
    mainContent?: PortableTextBlock
    seo?: Seo
}

export interface SomeOfOurCustomers {
    _id: string
    title: string
    sectors: SomeOfOurCustomersSection[]
    seo: Seo
    slug: string
}
type SomeOfOurCustomersSection = {
    sector: string
    svg: string
    customers: Pick<Client, 'logo' | 'name'>[]
}

export interface CustomerStories {
    title: string
    seo: Seo
    filter: {
        title: string
        sectors: customerStoriesSector[]
        clearFields: string
        featuredClient: {
            featured: Client
            items: Client[]
        }
    }
    stories: {
        heroStory: Client
    }
}
export interface CustomerStoriesPage {
    shared: {
        customerStories: CustomerStories
        sidebarMenu: any
    }
    consulting: {
        customerStories: CustomerStories
        sidebarMenu: any
    }
    outsourcing: {
        customerStories: CustomerStories
        sidebarMenu: any
    }
}
export interface Insights {
    relatedBlogs: any
    _id: string
    _type: string
    shared: {
        someOfOurCustomers: SomeOfOurCustomers
        customerStories: CustomerStories
        blogLandingPage: BlogLandingPageType
        webinar: WebinarLandingPageType
        resourceLibrary: BlogLandingPageType
        sidebarMenu: SidebarMenu
    }
    consulting: {
        someOfOurCustomers: SomeOfOurCustomers
        customerStories: CustomerStories
        blogLandingPage: BlogLandingPageType
        webinar: WebinarLandingPageType
        resourceLibrary: BlogLandingPageType
        sidebarMenu: SidebarMenu
    }
    outsourcing: {
        someOfOurCustomers: SomeOfOurCustomers
        customerStories: CustomerStories
        blogLandingPage: BlogLandingPageType
        webinar: WebinarLandingPageType
        resourceLibrary: BlogLandingPageType
        sidebarMenu: SidebarMenu
    }
}

export interface Investors {
    investorsRelation: InvestorType
    announcements: {
        slug: string
        itemsPerPage: number
        title: string
        people: Person[]
        seo: Seo
    }
    shareHolderCenter: IShareHolderCenterProps
    irContact: IR_ContactTypes
}
export type customerStoriesSector = {
    name: string
    svg: string
}
export interface Section extends HeroProps {
    _type: string
    departments?: Department[]
}

export type Department = {
    name: string
    _id: string
    people: Person[]
}

export type Person = {
    firstName: string
    middleName?: string
    lastName: string
    fullName: string
    position: string
    email: string
    phone?: string
    pictureUrl: string
    pictureAlt?: string
    picture: image
    ingress: string
    content?: PortableTextBlock
    slug?: {
        current: string
    }
    seo?: any
}

export type image = {
    _type: 'image'
    asset: {
        _ref: string
        _type: string
    }
    caption?: string
    attribution?: string
    crop?: imageCrop
    hotSpot?: hotSpot
    alt?: string
}

type imageCrop = {
    bottom: number
    left: number
    right: number
    top: number
}

type hotSpot = {
    height: number
    width: number
    x: number
    y: number
}

export interface Navigation {
    logos: {
        corporateLogoUrl: string
        outsourcingLogoUrl: string
        consultingLogoUrl: string
    }
    languages: string[]
    consulting: MenuProps[]
    outsourcing: MenuProps[]
    globalMenu: MenuProps[]
    corporate: MenuProps[]
    footer: FooterMenuItem[]
    bottomPanel: {
        copyRight: string
        address: string
        phone: string
        socialMedia: {
            XLink: string
            linkedinLink: string
            facebookLink: string
            youtubeLink: string
            instagramLink: string
        }
    }
}
export interface Navigation_V2 {
    logos: {
        corporateLogoUrl: string
        outsourcingLogoUrl: string
        consultingLogoUrl: string
    }
    languages: string[]
    globalMenu: {
        corporateGlobalMenus: MenuWithoutSubMenusType[]
        outsourcingGlobalMenus: MenuWithoutSubMenusType[]
        consultingGlobalMenus: MenuWithoutSubMenusType[]
    }
    consulting: {
        title: string
        menus: Menu_V2_Props[]
    }
    outsourcing: {
        title: string
        menus: Menu_V2_Props[]
    }
    corporate: {
        title: string
        menus: Menu_V2_Props[]
    }
    whoWeServe: {
        title: string
        menus: Menu_V2_Props[]
    }
    footer: FooterMenuItem[]
    bottomPanel: {
        copyRight: string
        address: string
        phone: string
        socialMedia: {
            XLink: string
            linkedinLink: string
            facebookLink: string
            youtubeLink: string
            instagramLink: string
        }
    }
}
export type Menu = {
    page: Page
    secondarySubMenu: {
        hasSecondarySubMenu: boolean
        menus: Page[]
    }
}
export type SubMenu = {
    isHighlighted?: boolean
    title: string
    pageUrl: string
    hasSecondarySubMenus: boolean
    secondarySubMenus?: SubMenu[]
}

export type SecondarySubMenu_V2 = {
    title: string
    pageUrl: string
}

export type SubMenu_V2 = {
    header?: string
    title: string
    hasSecondarySubMenus: boolean
    hasSubMenuLandingPage: boolean
    subMenuLandingPage: {
        title: string
        pageUrl: string
    }
    secondarySubMenus: SecondarySubMenu_V2[]
    pageUrl: string
}
export type MenuWithoutSubMenusType = {
    title: string
    pageUrl: string
    hasSubMenus?: boolean
    hasMainMenuLandingPage?: boolean
    mainMenuLandingPage?: {
        title: string
        pageUrl: string
    }
    subMenus?: {
        title: string
        pageUrl: string
    }[]
}
export interface Menu_V2_Props {
    header?: string
    title: string
    pageUrl: string | null
    message: string
    featuredResources: {
        title: string
        description: string
        image: string
        image1: string
        resourceSlug: string
        resourceType: string
        button: ButtonType
    }
    featuredWebcast: {
        title: string
        description: string
        image: string
        image1: string
        button: ButtonType
    }
    hasMainMenuLandingPage: boolean
    mainMenuLandingPage: {
        title: string
        pageUrl: string
    }
    hasSubMenus: boolean
    subMenus: SubMenu_V2[]
}
export type MenuProps = {
    page: {
        title: string
        pageUrl: string
        menuType: 'dropdown' | 'bar'
        subMenus: SubMenu[]
    }
    underlineColor: string
}

interface FooterMenuItem {
    _key: string
    title: string
    subColumns: FooterMenuItem[]
    rows: FooterLink[]
}

interface FooterLink {
    _key: string
    menuSectionTitle: string
    menusItem?: FooterLink[]
    title: string
    marginTop: number
    slug: string
    pageUrl: string
    pageLinkType: string
    referencePageUrl: any
}

export type Page = {
    title: string
    url: string
}
export interface LandingPageHeroProps {
    title?: string
    heading?: string
    subheading?: string
    button1?: ButtonType
    button2?: ButtonType
    backgroundVideoUrl: string
    overlayImageUrl: string
}

export type LandingPageVisibility = {
    mainLandingPage: boolean
    consultingLandingPage: boolean
    outsourcingLandingPage: boolean
}

export type BottomText = {
    topText: string
    bottomText: {
        text: string
        linkPage1?: string
        slugPage1?: string
        linkPage2?: string
        slugPage2?: string
    }
}

export type KeyNumberPanelType = {
    heading: string
    numbers: {
        value: string
        label: string
    }[]
}

export interface ProductsServicesPanelType {
    heading: string
    cards: {
        title: string
        description: string
        button: ButtonType
        image?: string
    }[]
}

export interface ResourcesPanelLandingType {
    heading: string
    resources: {
        image: string
        type: string
        title: string
        description: string
        slug: string
        image1?: string
    }[]
}

export interface AwardPanelType {
    heading: string
    awards: {
        image: string
        title: string
        description: string
    }[]
}

export interface CertificationsPanelType {
    title: string
    certificates: {
        image: string
        alt: string
        title: string
        description: string
    }[]
}

export interface IndustryBadgesPanelType {
    title?: string
    badges: {
        image: string
        alt?: string
    }[]
}

interface BoxProps {
    heading: string
    content: any
    image: string
    button: ButtonType
}

export interface TwoColumnPanelType {
    title?: string
    content?: string
    ctatext?: string
    ctaurl?: string
    image?: {
        url?: string
        asset?: { url?: string }
        alt?: string
    }
}

export interface BusinessAreasPanelTypes {
    heading: string
    leftBox: BoxProps
    rightBox: BoxProps
}

export type LandingPageType = {
    _id: string
    outsourcing: {
        title: string
        hero: LandingPageHeroProps
        slug: string
        description: string
        customerStories: {
            featured: Client
            items: Client[]
        }
        selectedCustomers: Client[]
        blogs: Blog[]
        seo?: Seo
        bottomText: BottomText
        logoPanel: LogoPanelType
        hasKeyNumberPanel: boolean
        keyNumberPanel?: KeyNumberPanelType
        peopleHubPanel?: {
            bannerCta?: BannerCtaType
        }
        productsServicesPanel?: ProductsServicesPanelType
        hasResourcesPanel: boolean
        resourcesPanelLanding?: ResourcesPanelLandingType
        hasReviewBannerRavenPanel: boolean
        reviewBannerRavenPanel?: {
            image: string
            alt?: string
            link: string
        }
        hasIndustryBadgesPanel: boolean
        industryBadgesPanel?: IndustryBadgesPanelType
        hasAwardPanel: boolean
        awardPanel?: AwardPanelType
        ctaPanel?: CtaPanelType
    }
    main: {
        title: string
        hero: LandingPageHeroProps
        slug: string
        description: string
        seo: Seo
        logoPanel: LogoPanelType
        productsAndServices: TopLevelPanel[]
        distributionPanel: TopLevelPanel[]
        investorPresentation: InvestorPresentationType
        customerStories: {
            featured: Client
            items: Client[]
        }
        esgPanel: EsgCard[]
        bottomText: BottomText
        hasResourcesPanel: boolean
        resourcesPanelLanding?: ResourcesPanelLandingType
        hasKeyNumberPanel: boolean
        keyNumberPanel?: KeyNumberPanelType
        hasMessagingPanel: boolean
        messagingPanel?: {
            image: string
            alt: string
            heading: string
            content: any
            button: ButtonType
            position: 'left' | 'right'
        }
        hasIndustryBadgesPanel: boolean
        industryBadgesPanel?: IndustryBadgesPanelType
        hasAwardPanel: boolean
        awardPanel?: AwardPanelType
        hasCertificatePanel: boolean
        certificatePanel?: CertificationsPanelType
        hasQuotePanel?: boolean
        quote?: Quote
        businessAreasPanelAbout: BusinessAreasPanelTypes
        ctaPanel?: CtaPanelType
    }
    consulting: {
        title: string
        hero: LandingPageHeroProps
        slug: string
        description: string
        seo?: Seo

        customerStories: {
            featured: Client
            items: Client[]
        }
        selectedCustomers: Client[]
        hasAwardPanel: boolean
        awardPanel?: AwardPanelType
        hasCertificatePanel: boolean
        certificatePanel?: CertificationsPanelType

        hasResourcesPanel: boolean
        resourcesPanelLanding?: ResourcesPanelLandingType
        hasKeyNumberPanel: boolean
        keyNumberPanel?: KeyNumberPanelType
        hasReviewBannerRavenPanel: boolean
        reviewBannerRavenPanel?: {
            image: string
            alt: string
            link: string
        }
        hasIndustryBadgesPanel: boolean
        industryBadgesPanel?: IndustryBadgesPanelType
        productsServicesPanel?: ProductsServicesPanelType
        campaignPanel: {
            cards: {
                id: string
                cardName: string
                title: string
                description: string
                image?: string
                button: ButtonType
            }[]
        }

        bottomText: BottomText

        ctaPanel?: CtaPanelType
    }
    shared: {
        quote: Quote & {
            visibility: LandingPageVisibility
        }
        sponsorshipsPanel: {
            visibility: LandingPageVisibility
            sponsors: Sponsor[]
            careerPanel: Omit<CareerCtaType, 'variant'>
        }
        newsVisibility: {
            visibility: LandingPageVisibility
        }
    }
}

export type industryPageTypes = {
    _key: string
    _id: string
    name: string
    slug: string
    seo?: Seo

    hasHeroPanel?: boolean
    heroObject?: HeroObject

    hasLogoCarouselPanel?: boolean
    logoPanel?: LogoPanelType

    hasMessagingPanel?: boolean
    messagingPanel?: MessagingPanelType

    hasBenefitsPanelIndustryPage?: boolean
    benefitsPanelIndustryPanel?: BenefitsPanelIndustryType

    hasProductPanelCompressed?: boolean
    talentDevelopmentPanel?: TalentDevelopmentPanelType

    hasIndustryStoryPanel?: boolean
    industryStoryPanel?: TopLevelPanel[]

    hasResourcesPanel?: boolean
    resourcesPanelLanding?: ResourcesPanelLandingType

    hasQuotePanel?: boolean
    quote?: Quote

    ctaPanel?: CtaPanelType
    seoPanel?: Seo
}

export type whoWeServeTypes = {
    title: string
    hero: LandingPageHeroProps
    slug: string
    description: string
    seo?: Seo

    bottomText: BottomText
    hasResourcesPanel: boolean
    resourcesPanelLanding?: ResourcesPanelLandingType
    hasKeyNumberPanel: boolean
    keyNumberPanel?: KeyNumberPanelType
    hasMessagingPanel: boolean
    messagingPanel?: {
        image: string
        alt: string
        heading: string
        content: any
        button: ButtonType
        position: 'left' | 'right'
    }

    hasIndustryStoryPanels: boolean
    industryStoryPanels: TopLevelPanel[]
    wantToKnowMore: BottomText
    hasBenefitsPanel: boolean
    benefitsPanel?: {
        title: string
        description: string
        benefits: {
            title: string
            description: string
            panelStyle: string
        }[]
    }
    hasMessagingPanel1: boolean
    messagingPanel1?: {
        image: string
        alt: string
        heading: string
        content: any
        button: ButtonType
        position: 'left' | 'right'
    }
    hasQuotePanel: boolean
    quote?: Quote
    ctaPanel?: CtaPanelType
}

export type TopLevelPanel = {
    image: {
        url: string
        image: image
        alt: string
    }
    contentSection: {
        heading: string
        slug: string
        description: string
        content: PortableTextBlock | string
        button: ButtonType
        position: 'left' | 'right'
    }
    id?: string
}

export type EsgCard = {
    title: string
    options: 'imageOnly' | 'content' | 'contentWithLinks'
    content?: {
        heading: string
        description: string
        button: ButtonType
    }
    image?: {
        url: string
        image: image
    }
    contentWithLinks?: {
        heading: string
        links: {
            title: string
            url: string
        }[]
    }
}
export type HeroProps = {
    showHero?: boolean
    hero_title: string
    media: Media
}

export type Media = {
    image: image
    video?: image
    mediaType: 'image' | 'video' | 'none'
    imageUrl: string
    videoUrl?: string
    alt?: string
}

export const enum MediaType {
    Image = 'image',
    Video = 'video',
    None = 'none',
}

export type SharedTemplateProps = {
    preview?: boolean
    loading?: boolean
    navigation: Navigation_V2
    draftMode: boolean
}
export interface PageTemplateProps extends SharedTemplateProps {
    page: PageType
}

export interface LocationPageTemplateProps extends SharedTemplateProps {
    offices: Offices
    content: Location
    locations: string[]
}

export interface CustomerStoryPageTemplateProps extends SharedTemplateProps {
    page: Client
}

export interface SomeOfOurCustomersTemplateProps extends SharedTemplateProps {
    page: {
        shared: {
            someOfOurCustomers: SomeOfOurCustomers
            sidebarMenu: SidebarMenu
        }
        consulting: {
            someOfOurCustomers: SomeOfOurCustomers
            sidebarMenu: SidebarMenu
        }
        outsourcing: {
            someOfOurCustomers: SomeOfOurCustomers
            sidebarMenu: SidebarMenu
        }
    }
}

export interface CustomerStoriesTemplateProps extends SharedTemplateProps {
    page: CustomerStoriesPage
    clients: Client[]
    pageType: string
}

export interface ManagementTeamTemplateProps extends SharedTemplateProps {
    content: ICorporateGovernance
}

export interface BoardOfDirectorsTemplateProps extends SharedTemplateProps {
    content: ICorporateGovernance
}

export interface CommonTemplateProps extends SharedTemplateProps {
    page: ICorporateGovernance
}
export interface AnnouncementTemplateProps extends SharedTemplateProps {
    slug: 'news' | 'company-announcement'
    leftColumn: {
        heading: string
        intro: string
        date: Date
        content: PortableTextBlock | string
        imageUrl?: string | undefined
    }
    rightColumn: {
        relatedContents: Release[]
    }
}
export interface GeneralArticleProps extends SharedTemplateProps {
    leftColumn: {
        heading: string
        date: Date
        content: PortableTextBlock | string
        imageUrl?: string | undefined
        hasHubspotForm?: boolean
        hubSpotForm?: {
            buttonTitle?: string
            title?: string
            formId: string
        }
    }
    rightColumn?: {
        relatedArticles: {
            title: string
        }[]
    }
    sidebarMenus: SidebarMenu
    seo: Seo
}
export interface IShareHolderCenterProps {
    title: string
    name: string
    slug: string
    primaryInsiders: {
        externalLink: string
    }
    generalMeetings: GeneralArticleProps
    dividends: GeneralArticleProps
    analystCoverage: GeneralArticleProps
    shareRegisterAndAdvisors: GeneralArticleProps
    sidebarMenu: SidebarMenu
}

export interface ShareHolderCenterProps extends SharedTemplateProps {
    page: IShareHolderCenterProps
}
export interface CommonListingPageTemplateProps extends SharedTemplateProps {
    title: string
    people: Person[]
    items: Release[]
    groups?: GroupsType[]
    slug: 'news' | 'company-announcement'
    itemsPerPage: number
    seo?: Seo
}

export interface IBoardOfDirectors {
    title: string
    people: Person[]
    seo: Seo
}
export interface IManagementTeam {
    title: string
    seo: Seo
    teams: {
        title: string
        people: Person[]
    }[]
}

export interface ICommonTemplate {
    leftColumn: {
        title: string
        image?: string
        description: string
        alt?: string
        content: PortableTextBlock
    }
    seo: Seo
}

export interface ICorporateGovernance {
    boardOfDirectors: IBoardOfDirectors
    managementTeam: IManagementTeam
    investorRelationPolicy: ICommonTemplate
    corporateGovernancePolicy: ICommonTemplate
    nominationCommittee: ICommonTemplate
    articlesAndAssociationsForZalarisASA: ICommonTemplate
    whistleblowingChannel: ICommonTemplate
    privacyPolicy: ICommonTemplate
    sidebarMenu: SidebarMenu
}

export interface HeaderProps {
    navigation: Navigation_V2
    content:
        | NewsListProps
        | PageType
        | LandingPageType
        | ProductOverviewType
        | SomeOfOurCustomers
        | Sponsorship
        | BoardManagementShare
        | whoWeServeTypes
}

// ENTITY

type RelatedLink = {
    name: string
    slug: string
}

export type RelatedContent = {
    variants:
        | 'solution'
        | 'service'
        | 'sap'
        | 'peoplehub'
        | 'managed-services'
        | 'consulting'
        | null
    title: string
    service: RelatedLink
    story: RelatedLink
    content: {
        attachFile: {
            title: string
            fileUrl: string
            description: string
        }
        content: {
            title: string
            slug: string
        }
    }
}

export type CtaPanelType = {
    showCTA: boolean
    options: 'local' | 'global' | 'customGlobal'
    localCta: {
        variant: CtaVariant
        productCta: ProductCtaType
        bannerCta: BannerCtaType
        careerCta: CareerCtaType
    }
    globalCta: GlobalCtaType
    customGlobalCta?: CustomGlobalCtaType
}
export type Locale = 'en' | 'de' | 'pl'

export type ProductCtaType = {
    title: string
    description: string
    content: string
    image: string
}

export type GlobalCtaType = {
    title: string
    description?: string
    formId: string
    image: string
    alt?: string
    locale?: Locale
}

export type CustomGlobalCtaType = Omit<GlobalCtaType, 'locale'> & {
    locale?: Locale
}

export type BannerCtaType = {
    image?: {
        url?: string
        image?: image
    }
    description?: string
    button?: ButtonType
}
export type CareerCtaType = {
    image: {
        url: string
        image: image
    }
    title: string
    description: string
    button: ButtonType
    alt?: string
}

export type Offices = {
    offices: Location[]
}
export type Location = {
    _id: string
    _type: string
    slug: string
    image: string
    alt: string
    heroImage: image
    location: string
    offices: Office[]
    contactPeople: {
        title: string
        people: Person[]
    }
    about: string
    keyClients: Client[]
    accreditations: Accreditation[]
    productServices: {
        title: string
        button: ButtonType
    }[]
    publications: {
        title: string
        button: ButtonType
    }[]
    seo: Seo
}

export type Client = {
    _id: string
    name: string
    date: string
    managedServicesSlug: string
    consultingSlug: string
    managedServicesResourcesSlug: string
    consultingResourcesSlug: string
    logo: {
        asset: image
        url: string
        alt: string
    }
    imageCustomersStory: {
        asset: image
        url: string
        alt: string
    }
    sector: {
        name: string
        svg: string
    }
    employees: number
    location: string
    joinedYear: string
    customerStory: customerStory
    technologicalScope?: string
    serviceScope?: string
    solution?: ('consulting' | 'support' | 'outsourcing')[]
    hasStory: boolean
    seo: Seo
}

export type customerStory = {
    employees: number
    location: string
    joinedYear: string
    title: string
    description: string
    heroImage: {
        asset: image
        url: string
        alt?: string
    }
    content: PortableTextBlock
    topLevelPanel: TopLevelPanel[]
    quote: Quote
    date: Date
}
export type Quote = {
    text?: string
    author?: string
    image?: string
    alt?: string
    button?: ButtonType
}
export type Accreditation = {
    _type: string
    _key: string
    alt: string
    caption: string
    asset: any
    image?: string
}

export type Office = {
    title: string
    addresses?: Array<{
        addressType: 'postal address' | 'visiting address'
        address: Address
        phone: string
        mapLink: string
    }>
}

export type Address = {
    address1: string
    address2: string
    city: string
    state: string
    zipCode: string
    country: string
}

export interface ProductOverviewType {
    name: string
    content: PortableTextBlock
    category: CategoryType[]
    seo: Seo
}

export interface RelatedServiceSolutionPanelType {
    heading: string
    title: string
    buttonHeading: string
    productGroups?: {
        _id: string
        name: string
        slug: string
        _type?: string
    }
    items?: {
        title: string
        buttonHeading: string
        productGroups?: {
            _id: string
            name: string
            slug: string
            _type?: string
        }
    }[]
}

export interface RelatedContentPanelTypes {
    contentItems: Array<{
        contentType: 'file' | 'blog' | 'webinar'
        type?: string
        fileTitle?: string
        attachFile?: {
            title: string
            fileUrl: string
        }
        blogReference?: {
            title: string
            slug: {
                current: string
            }
        }
        webinarReference?: {
            title: string
            slug: {
                current: string
            }
        }
    }>
}

export interface TalentDevelopmentPanelType {
    title: string
    name: string
    description: string
    image?: string
    alt?: string
    features?: {
        title: string
        buttonTitle: string
        products?: {
            _id: string
            name: string
            slug: string
            productGroup?: { _id: string; name: string; slug: string }[]
            productCategory?: { _id: string; name: string; slug: string }[]
        }
    }[]
}

//Logo panal

export interface LogoPanelType {
    heading: string
    clientLogo: Client[]
    button?: ButtonType
}

// New Version V2 types
export interface CategoryTypeV2 {
    _key: string
    _id: string
    svgName: string
    name: string
    title: string
    slug: string
    changeOrder: string
    hasHeroPanel?: boolean
    heroObject: HeroObject
    image: image
    content: PortableTextBlock
    content1: PortableTextBlock
    hasProductsPanel?: boolean
    productPanel: {
        title: string
        description: string
        productGroups: ProductGroupTypeV2[]
        products: ProductTypeV2[]
    }
    hasModulePanel?: boolean
    modulePanel: {
        title: string
        description: string
        modules: Array<{
            title: string
            content: PortableTextBlock
            image?: string
        }>
    }

    productGroups: ProductGroupTypeV2[]
    groups: ProductGroupTypeV2[]
    selected: ProductTypeV2[]
    relatedContent: RelatedContent
    ctaPanel: CtaPanelType
    seo: Seo
    navigationType: 'internal' | 'external'

    hasLogoCarouselPanel?: boolean

    logoPanel: LogoPanelType
    hasReviewBannerRavenPanel?: boolean
    reviewBannerRavenPanel: {
        image: string
        alt: string
        link: string
    }
    hasFAQPanel?: boolean
    faqSection?: {
        topTitle: string
        questionsItems: {
            title: string
            content: PortableTextBlock
        }[]
    }
    hasBenefitsPanel?: boolean
    benefitsPanel?: {
        title: string
        description: string
        benefits: {
            title: string
            description: string
            panelStyle: string
            icon?: string // Changed from object to string
            alt?: string // Moved alt to be a sibling of icon
        }[]
    }
    hasBenefitsSidePanel?: boolean
    benefitsSidePanel?: {
        image?: string
        alt?: string
        heading?: string
        description?: string
    }
    hasMainOverviewPanelVersionOne?: boolean
    mainOverViewPanel?: {
        topTitle: string
        panelItems: {
            title: string
            content: PortableTextBlock
        }[]
    }
    hasCustomerStoriesPanel?: boolean
    categoryCardCluster?: {
        cards?: {
            id: string
            cardName: string
            story?: {
                customerStory: {
                    title: string
                    description: string
                    heroImage: {
                        url: string
                    }
                }
                consultingSlug: string
                managedServicesSlug: string
            }
        }[]
        button?: ButtonType
    }
    hasGlobalPanel?: boolean
    globalPanel?: {
        title: string
        description: string
        image: string
        button: ButtonType
    }
    hasGlobalAndSMBPanel?: boolean
    globalSmbPanel?: {
        heading: string
        title: string
        description: string
        image: string
        button: ButtonType
    }[]

    hasMessagingPanel: boolean
    messagingPanel: {
        quote: string
    }

    hasCustomerQuotePanel?: boolean
    quotePanel: {
        quote: string
        image: string
        alt: string
        customerName: string
        customerJobTitle: string
    }
    hasHowWeWorkPanel?: boolean
    howWeWork: {
        title: string
        description: string
        image: string
        alt: string
        bulletPoints: string[]
    }
    hasKeyFigurePanel?: boolean
    keyFigurePanel: {
        title: string
        subtitle: string
        graphData: string[]
        keyFigures: {
            value: string
            label: string
        }[]
    }
    hasSAPPartnerLogoPanel?: boolean
    sapPartnerPanel: {
        title: string
        description: string
        image: string
        alt: string
    }[]

    hasProductPanelCompressed?: boolean
    talentDevelopmentPanel: TalentDevelopmentPanelType

    hasRelatedSolutionsAndServicesPanel?: boolean
    relatedServiceSolutionPanel: {
        solutions: RelatedServiceSolutionPanelType
        services: RelatedServiceSolutionPanelType
    }
    hasSpecialIntegrationPanel: boolean
    specialIntegrationPanel: {
        title: string
        description: string
        icons: {
            image: string
        }[]
        button: ButtonType
    }
    hasCampaignPanel: boolean
    campaignPanel: {
        cards: {
            id: string
            cardName: string
            title: string
            description: string
            image?: string
            button: ButtonType
        }[]
    }
    hasRelatedContentPanel: boolean
    relatedContentPanel: RelatedContentPanelTypes
    hasMainOverviewPanelVersionTwo: boolean
    alternativeOverview: {
        image: string
        heading: string
        description: string
        button: ButtonType
    }
    panelOrder?: string[]
}

export interface ProductGroupTypeV2 extends CategoryTypeV2 {
    groupSummary: string
    products: ProductTypeV2[]
    selected: ProductTypeV2[]
    hasModulesPanel?: boolean
    modulesPanel?: {
        title: string
        description: string
        modules: Array<{
            title: string
            content: any
            image?: string
        }>
    }
}

export interface ProductTypeV2 extends CategoryTypeV2 {
    contentBeforeImage: any[]
    productGroup: ProductGroupTypeV2[]
    productCategory?: Array<{
        _id: string
        name?: string
        slug: string
    }>
    productInformation: any
    productSummary: PortableTextBlock
    image1: string
    image2: string
    ctaPanel: CtaPanelType
    seo: Seo
}

// old version
export interface CategoryType {
    _id: string
    _type: string
    title: string
    slug: string
    svgName: string
    name: string
    description: string
    image: image
    content: PortableTextBlock
    productHeading: string
    productGroups: ProductGroupType[]
    groups: ProductGroupType[]
    relatedContent: RelatedContent
    ctaPanel: CtaPanelType
    seo: Seo
    navigationType: 'internal' | 'external'
}

export interface ProductGroupType {
    _key: string
    _id: string
    svgName: string
    name: string
    title: string
    slug: string
    heroObject: HeroObject
    image: image
    content: PortableTextBlock
    content1: PortableTextBlock
    products: ProductType[]
    selected: ProductType[]
    relatedContent: RelatedContent
    ctaPanel: CtaPanelType
    seo: Seo
    navigationType: 'internal' | 'external'
}

export interface ProductType {
    _id: string
    _key: string
    svgName: string
    name: string
    slug: string
    image: image
    content: any[]
    contentBeforeImage: any[]
    productGroup: ProductGroupType[]
    productInformation: any
    productSummary: PortableTextBlock
    image1: string
    image2: string
    relatedContent: RelatedContent
    ctaPanel: CtaPanelType
    seo: Seo
}

export interface HeroObject {
    title: string
    subheading?: string
    description: string
    mediaType: 'image' | 'video'
    image?: string
    alt?: string
    video?: string
    content?: any
    button?: ButtonType
    heroStats: string[]
}
export interface AwardItem {
    title: string
    description: string
    icon?: string // URL to an icon/image
}

export interface AwardPanelData {
    title?: string
    awards?: AwardItem[]
}

export interface CertificateItem {
    title: string
    description?: string
    image?: string // URL to certificate image
    alt?: string
}

export interface KeyNumberItem {
    value: string // e.g. "99%", "120+", "1.5M"
    label: string
}

export interface KeyNumbersPanelType {
    heading?: string
    numbers: KeyNumberItem[]
}
// sustainability

export interface SustainabilityType {
    title: string
    _key: string
    _id: string
    slug: string
    heroObject: {
        title: string
        name: string
        slug: string
        image?: string
        alt?: string
        content: PortableTextBlock
        button: ButtonType
    }
    subSustainability: SustainabilityModuleType[]
    seo: Seo
}
export interface SustainabilityModuleType {
    navigationType: 'internal' | 'external'
    subSustainability: SustainabilityModuleType[]
    _key: string
    _id: string
    title: string
    name: string
    slug: string
    image: image
    alt: string
    content: PortableTextBlock
    button: ButtonType
    productSummary: PortableTextBlock
    cta: CtaPanelType
    seo: Seo
}

// CompanyOverview Types

export interface CompanyOverviewType {
    missionValue: any
    title: string
    _key: string
    _id: string
    slug: string
    description: string
    image: string
    alt: string
    content: PortableTextBlock
    button: ButtonType
    missionValuePanel: MissionValuePanelType[]
    topLevelPanel: TopLevelPanel[]
    subSustainability: SustainabilityModuleType[]
    sidebarMenu: SidebarMenu
    seo: Seo
}
export interface MissionValuePanelType {
    svgName: string
    image: string
    title: string
    description: string
    alt: string
}

// Dirstribution&Prducts Types

export interface DistributionProductsType {
    title: string
    _key: string
    _id: string
    slug: string
    description: string
    image: string
    alt: string
    content: PortableTextBlock
    button: ButtonType
    topLevelPanel: TopLevelPanel[]

    seo: Seo
}

// Alliances&Partner Types

export interface AlliancesPartnerTypes {
    title: string
    _key: string
    _id: string
    slug: string
    description: string
    partnerArray: {
        _id: string
        _key: string
        title: string
        description: string
        image: string
        alt: string
    }[]

    seo: Seo
}

export interface ProductOverviewTemplateProps extends SharedTemplateProps {
    page: ProductOverviewType
}

export interface CategoryTemplateProps extends SharedTemplateProps {
    page: CategoryType
}

export interface GroupTemplateProps extends SharedTemplateProps {
    params: Query
    page: ProductGroupType
    categoryData: CategoryType
}

export interface ProductTemplateProps extends SharedTemplateProps {
    page: ProductType
    categoryData?: CategoryType
}

//new version

export interface CategoryTemplatePropsV2 extends SharedTemplateProps {
    page: CategoryTypeV2
}

export interface GroupTemplatePropsV2 extends SharedTemplateProps {
    params: Query
    page: ProductGroupTypeV2
    categoryData: CategoryTypeV2
}

export interface ProductTemplatePropsV2 extends SharedTemplateProps {
    page: ProductTypeV2
    categoryData?: CategoryTypeV2
}

export interface InvestorPageProps extends SharedTemplateProps {
    page: InvestorType
    announcements: CisionAnnouncements
}
export type File = {
    name: string
    title: string
    url: string
    date: string
}

export type Announcement = {
    id: number
    title: string
    date: Date
    url: string
    mainContent: PortableTextBlock
    intro: string
    image: string
}
export interface PresentationSmallCard {
    title: string
    description: string
    button: ButtonType
    report: File
}
export interface InvestorType {
    _key: string
    _id: string
    title: string
    slug: string
    heroObject: {
        title: string
        name: string
        description: string
        button: ButtonType
        image: image
        alt: string
        upcomingEvents: {
            title: string
            button: ButtonType
            event: {
                name: string
                date: string
            }
        }

        events: File[]
    }
    announcementSection: {
        title: string
        announcements: Announcement[]
        button: ButtonType
    }
    investorPresentation: InvestorPresentationType
    sidebarMenu: SidebarMenu
    seo: Seo
}
export type InvestorPresentationType = {
    title: string
    videoButton: ButtonType
    button: ButtonType
    cards: PresentationSmallCard[]
}

// webinar landingpage types
interface SpeakerType {
    _id: string
    title: string
    jobTitle: string
    content: PortableTextBlock
    image?: string
    alt?: string
    button: ButtonType
}
export interface WebinarType {
    _id: string
    title: string
    slug: string
    date?: string
    time?: string
    date_and_time?: string
    webinarType?:
        | 'upcomingWebinar'
        | 'onDemandWebinar'
        | 'upcomingEvent'
        | 'pastEvent'
    duration?: string
    location?: string
    organizerName?: string
    organizerEmail?: string
    image?: string
    alt: string
    description?: string
    content: PortableTextBlock
    speakers: SpeakerType[]
    button: ButtonType
    sidebarWebinars: SidebarWebinarsType
    hubspotForm?: {
        showForm: boolean
        title?: string
        description?: string
        formId?: string
    }
    seo: Seo
    thumbnailImage: string
}

export type WebinarItem = {
    _id: string
    title: string
    date: string
    location: string
    slug: string
}

export type SidebarSection = {
    title?: string
    pastWebinarsOnDemand?: WebinarItem[]
    pastEventsInPerson?: WebinarItem[]
    button?: {
        text?: {
            customText?: string
        }
    }
}
export type SidebarWebinarsType = {
    pastWebinarsOnDemandSidebar?: SidebarSection
    pastEventsInPersonSidebar?: SidebarSection
    pastEventsOnSiteSidebar?: SidebarSection
}

export interface WebinarLandingPageType {
    _id: string
    title: string
    date_and_time?: string
    featuredWebinars: {
        featuredWebinar: WebinarType
        buttonTitle: string
    }
    upcomingWebinarsSection: Array<{
        webinar: WebinarType
        buttonTitle: string
    }>
    pastWebinarsOnDemandSection: {
        title: string
        pastWebinarsOnDemand: Array<{
            webinar: WebinarType
            buttonTitle: string
        }>
    }
    pastEventsInPersonSection: {
        title: string
        pastEventsInPerson: Array<{
            webinar: WebinarType
            buttonTitle: string
        }>
    }
    sidebarWebinars?: SidebarWebinarsType
    seo: Seo
}

export interface PastWebinarPageType {
    _id: string
    title: string
    pastWebinars: { webinar: WebinarType; buttonTitle: string }[]
    pastEvents: { webinar: WebinarType; buttonTitle: string }[]
    itemsPerPage: number
    sidebarWebinars?: {
        title?: string
        upcomingEventsAndWebinars?: WebinarType[]
    }
    seo: Seo
}

export interface WebinarLandingPageTemplateProps extends SharedTemplateProps {
    page: Insights
}
export interface WebinarTemplateProps extends SharedTemplateProps {
    page: WebinarType
}

// Report presentation ,finical calendar , file download types

export interface DownloadFileType {
    title: string
    linkUrl: string
}

export interface QuarterType {
    quarterName: string
    report?: File
    presentation?: File
    externalLink?: {
        linkUrl: string
        title: string
    }
    randomFiles: File[]
}

export interface YearType {
    yearTitle: string
    quarters: QuarterType[]
}

export interface FinancialCalendarType {
    title: string
    upcomingEvent: string
    events: FinancialCalendarEvent[]
    seo: Seo
}

export interface FinancialCalendarEvent {
    eventTitle: string
    event: string[]
}

export interface DownloadReportType {
    title: string
    upcomingEvent: string
    eventTitle: string
    downloadFiles: DownloadFileType[]
    seo: Seo
}

export interface WhyInvestInZalarisType {
    title: string
    description: string
    image: string
    alt: string
    content: PortableTextBlock
    formId: string
    seo: Seo
}

export interface ReportPresentationType {
    title: string
    description: string
    slug: string
    years: YearType[]
    financialCalendar: FinancialCalendarType
    downloadReport: DownloadReportType
    sidebarMenu: SidebarMenu
    seo: Seo
}

export interface ReportPresentationTemplateProps extends SharedTemplateProps {
    page: ReportPresentationType
}

// board management Share types

export interface Shareholder {
    shareholderName: string
    position: string
    shares: string
    shareOption: string
    rsus: string
}
export interface MajorShareholders {
    rank: string
    investor: string
    stake: string
    holding: string
    type: string
}
export interface TableGroup {
    tableTitle: string
    lastUpdated: string
    tableHeaders: string[]
    shareholders: Shareholder[]
    majorShareholders: MajorShareholders[]
}

export interface BoardManagementShare {
    title: string
    slug: {
        current: string
    }

    pageType: string
    tableGroups: TableGroup[]
    sidebarMenu: SidebarMenu
    seo: Seo
}

export interface BoardManagementShareTemplateProps extends SharedTemplateProps {
    page: BoardManagementShare
}
export interface SustainabilityTemplateProps extends SharedTemplateProps {
    page: SustainabilityType
}
export interface SustainabilityModuleTemplateProps extends SharedTemplateProps {
    page: SustainabilityModuleType
}

export interface CompanyOverviewTemplateProps extends SharedTemplateProps {
    page: CompanyOverviewType
}

export interface DistributionProductsTemplateProps extends SharedTemplateProps {
    page: DistributionProductsType
}
export interface AlliancesPartnersTemplateProps extends SharedTemplateProps {
    page: AlliancesPartnerTypes
}
export interface legalNoticeProps extends SharedTemplateProps {
    page: legalnoticeType
}

export interface ProductOverviewTemplateProps extends SharedTemplateProps {
    page: ProductOverviewType
}

export interface CategoryTemplateProps extends SharedTemplateProps {
    page: CategoryType
}

export interface GroupTemplateProps extends SharedTemplateProps {
    params: Query
    page: ProductGroupType
    categoryData: CategoryType
}

export interface ProductTemplateProps extends SharedTemplateProps {
    page: ProductType
    categoryData?: CategoryType
}

export interface Sponsor {
    logoUrl: string
    logoAlt: string
    imageUrl: string
    imageAlt: string
    quote: Quote
    description: string
    name: string
    title: string
    button: ButtonType
    optional?: {
        videoPanel: {
            video: string
            videoText: {
                title: string
                text: string
            }
        }
        teamZalaris?: {
            teamZalarisTitle: string
            team: {
                imageUrl: string
                alt: string
                title: string
                location: string
                button?: ButtonType
            }[]
        }
        keyFigures?: {
            svgName: string
            title: string
            lead: string
        }[]
    }
}

export interface Sponsorship {
    title: string
    name: string
    description: string
    imageUrl: string
    slug: string
    careerCta: CareerCtaType
    ctaPanel?: CtaPanelType
    sponsors: Sponsor[]
    seo: Seo
}

export type InputField = {
    name: string
    type: 'text' | 'email' | 'dropdown' | 'textarea' | 'phone' | 'checkbox'
    placeholder: string
    required: boolean
    options?: string[]
}
export interface IR_ContactTypes {
    name: string
    slug: string
    title: string
    heading: string
    subHeading: string
    description: PortableTextBlock
    topText: string
    bottomText: string
    formId: string
    image: string
    alt: string
    seo: Seo
}

export interface IR_ContactPage extends SharedTemplateProps {
    content: IR_ContactTypes
}

export interface PoliciesType {
    title: string
    name: string
    slug: string
    privacyPolicy: GeneralArticleProps
    informationSecurityPolicy: GeneralArticleProps
    qualityPolicy: GeneralArticleProps
    codeOfConduct: GeneralArticleProps
    theNorwegianTransparencyAct: GeneralArticleProps
    sidebarMenu: SidebarMenu
}

export interface PoliciesProps extends SharedTemplateProps {
    page: PoliciesType
}

// blog Landingpage types

export interface BlogLandingPageType {
    _id: string
    title: string
    description?: string
    itemsPerPage: number
    featuredBlog: {
        blog: Blog
        button: ButtonType
    }

    featuredResource: {
        resource: Blog
        button: ButtonType
    }

    relatedBlogs: Blog[]
    mostPopularBlogs?: {
        title: string
        popularBlog: {
            _id: string
            blog: Blog
            button: ButtonType
        }[]
    }
    signUpForm?: {
        title: string
        formId: string
    }
    resourceBottomPanel: {
        title: string
        description: string
        image: string
        button: ButtonType
    }
    seo: Seo
}

export interface BlogLandingPageProps extends SharedTemplateProps {
    content: Insights
}

export interface Query {
    [key: string]: string
}

// NEW TYPES for Industry Page Panels
export interface MessagingPanelType {
    image: string
    alt: string
    heading: string
    content: PortableTextBlock | string
    button: ButtonType
    position: 'left' | 'right'
}

interface BenefitsPanelIndustryItem {
    image?: string
    heading?: string
    subHeading?: string
}

export interface BenefitsPanelIndustryType {
    heading?: string
    subHeading?: string
    panel?: BenefitsPanelIndustryItem[]
}
// END NEW TYPES

export interface ThankYouType {
    _id: string
    _type: string
    title: string
    subtitle?: string
    description: PortableTextBlock
    image?: string
    alt?: string
}
export interface ThankYouforfeedbackType {
    _id: string
    _type: string
    title: string
    subtitle?: string
    description: PortableTextBlock
    image?: string
    alt?: string
}
export interface YourOpinonMattersType {
    _id: string
    _type: string
    title: string
    subtitle?: string
    description: PortableTextBlock
    image?: string
    alt?: string
    hubspotformid: string
}
export interface legalnoticeType {
    _id: string
    _type: string
    title: string
    description: PortableTextBlock
    image?: string
    alt?: string
    seo: Seo
}

export interface luggageTagType {
    _id: string
    _type: string
    title: string
    description: PortableTextBlock
    image?: string
    hubspotformid: string
    alt?: string
    seo: Seo
}

export interface BuilderBlockBase {
    _key: string
    _type: string
    anchorId?: string
    background?: string
    includeAnimation?: boolean
    className?: string
}

export interface HeroBlockType extends BuilderBlockBase {
    _type: 'heroBlock'
    eyebrow?: string
    heading: string
    subheading?: string
    description?: PortableTextBlock[]
    textAlign?: 'left' | 'center'
    fullHeight?: boolean
    backgroundImage?: image
    hubspotFormId?: string
    rightColumnMedia?: {
        mediaType?: 'image' | 'video'
        videoUrl?: string
        image?: image
    }
    buttons?: BuilderButton[]
    badgeList?: Array<{
        _key: string
        label: string
        icon?: image
    }>
}

export interface HeroPanelBlockType extends BuilderBlockBase {
    _type: 'heroPanelBlock'
    theme?: 'dark' | 'light'
    heading: string
    body?: string
    buttons?: BuilderButton[]
    media?: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
    backgroundImage?: image
}

export interface TabbedPanelBlockType extends BuilderBlockBase {
    _type: 'tabbedPanelBlock'
    heading?: string
    tabs: Array<{
        _key?: string
        label?: string
        title: string
        body?: PortableTextBlock[]
        bullets?: string[]
        buttons?: BuilderButton[]
        media?: {
            mediaType?: 'image' | 'video'
            image?: image
            videoUrl?: string
        }
    }>
    backgroundImage?: image
}

export interface CircularTabsBlockType extends BuilderBlockBase {
    _type: 'circularTabs'
    heading?: string
    subheading?: string
    background?: string
    tabs: Array<{
        _key?: string
        label: string
        title: string
        body?: PortableTextBlock[]
        image?: image
    }>
}

export interface RichTextBlockType extends BuilderBlockBase {
    _type: 'richTextBlock'
    eyebrow?: string
    heading?: string
    layout?: 'default' | 'narrow' | 'full'
    body: PortableTextBlock[]
}

export interface MediaTextBlockType extends BuilderBlockBase {
    _type: 'mediaTextBlock'
    layout?: 'mediaLeft' | 'mediaRight' | 'stacked'
    eyebrow?: string
    heading: string
    body?: PortableTextBlock[]
    buttons?: BuilderButton[]
    media: {
        image?: image
        caption?: string
        videoUrl?: string
    }
    highlights?: Array<{
        _key: string
        label: string
        value: string
    }>
}

export interface MediaFeatureBlockType extends BuilderBlockBase {
    _type: 'mediaFeatureBlock'
    theme?: 'dark' | 'light'
    eyebrow?: string
    heading: string
    body?: PortableTextBlock[]
    media: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
    patternImage?: image
    popup?: {
        title?: string
        description?: string
        hubspotFormId?: string
        youtubeUrl?: string
        image?: image
    }
    cta?: {
        label?: string
    }
}

export interface MediaSplitBlockType extends BuilderBlockBase {
    _type: 'mediaSplitBlock'
    theme?: 'dark' | 'light'
    layout?: 'textLeft' | 'textRight'
    eyebrow?: string
    heading: string
    body?: PortableTextBlock[]
    buttons?: BuilderButton[]
    media: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
}

export interface VideoPanelBlockType extends BuilderBlockBase {
    _type: 'videoPanelBlock'
    title: string
    description?: string
    videoUrl: string
    caption?: string
    rippleOnHover?: boolean
}

export interface CtaBannerBlockType extends BuilderBlockBase {
    _type: 'ctaBannerBlock'
    kicker?: string
    heading: string
    body?: string
    textColor?: 'dark' | 'light'
    buttons?: BuilderButton[]
}

export interface LogoGridBlockType extends BuilderBlockBase {
    _type: 'logoGridBlock'
    heading?: string
    description?: string
    columns?: number
    outerBackground?: string
    innerBackground?: string
    sectionClassName?: string
    customerStoryLogos?: Client[]
}

export interface BenefitsBlockType extends BuilderBlockBase {
    _type: 'benefitsBlock'
    eyebrow?: string
    heading: string
    description?: string
    illustration?: image
    benefits?: Array<{
        _key: string
        title: string
        description?: string
    }>
}

export interface SimpleTitleCardBlockType extends BuilderBlockBase {
    _type: 'simpleTitleCardBlock'
    heading: string
    description?: string
    cards?: Array<{
        _key: string
        icon?: image
        title: string
        description?: string
    }>
}

export interface ResourceCardsBlockType extends BuilderBlockBase {
    _type: 'resourceCardsBlock'
    eyebrow?: string
    heading: string
    description?: string
    cards?: Array<{
        _key: string
        badge: string
        title: string
        description?: string
        thumbnail?: image
        ctaLabel: string
        ctaLink: string
        isExternal?: boolean
    }>
}

export interface DualBenefitsBlockType extends BuilderBlockBase {
    _type: 'dualBenefitsBlock'
    columns?: Array<{
        _key: string
        badge?: string
        icon?: image
        title: string
        description?: string
        thumbnail?: image
        benefits?: PortableTextBlock[]
    }>
}

export interface LogoPairBlockType extends BuilderBlockBase {
    _type: 'logoPairBlock'
    logos: Array<{
        _key: string
        image?: image
        alt?: string
    }>
}

export interface DownloadCtaBlockType extends BuilderBlockBase {
    _type: 'downloadCtaBlock'
    theme?: 'dark' | 'light'
    accentHeading: string
    heading: string
    body?: string
    image?: image
    buttons?: BuilderButton[]
}

export interface SimpleCtaPanelBlockType extends BuilderBlockBase {
    _type: 'simpleCtaPanel'
    title: string
    description?: string
    variant?: 'standard' | 'wide'
    background?: 'light' | 'dark' | string
    buttons?: BuilderButton[]
    cta?: SimpleCtaType
}

export interface InfoBannerBlockType extends BuilderBlockBase {
    _type: 'infoBannerBlock'
    theme?: 'dark' | 'light'
    text?: string
    subtext?: string
}

export interface FloatingAvatarsBlockType extends BuilderBlockBase {
    _type: 'floatingAvatarsBlock'
    heading: string
    subheading?: string
    buttons?: BuilderButton[]
    avatars?: Array<{
        _key?: string
        image?: image
    }>
}

export interface ModelCardsBlockType extends BuilderBlockBase {
    _type: 'modelCardsBlock'
    title: string
    background?: string
    ringImage?: image
    includeAnimation?: boolean
    cards?: Array<{
        _key: string
        icon?: image
        title: string
        description?: string
    }>
}

export interface ZalarisModelBlockType extends BuilderBlockBase {
    _type: 'zalarisModelBlock'
    title: string
    mainDescription?: string
    background?: string
    personImage?: image
    includeAnimation?: boolean
    cards?: Array<{
        _key?: string
        title: string
        description?: string
        theme?: 'dark' | 'light'
    }>
}

export interface DifferentiatorsBlockType extends BuilderBlockBase {
    _type: 'differentiatorsBlock'
    heading: string
    theme?: 'dark' | 'light'
    background?: string
    cards?: ModelCardsBlockType['cards']
}

export interface DifferentiatorsMediaCard {
    _key?: string
    icon?: image
    iconHover?: image
    title: string
    body?: string
    background?: string
    hoverBackground?: string
}

export interface DifferentiatorsMediaBlockType extends BuilderBlockBase {
    _type: 'differentiatorsMediaBlock'
    heading?: string
    media?: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
    cards?: DifferentiatorsMediaCard[]
    backgroundImage?: image
}

export interface CustomerVoiceStat {
    _key?: string
    value: string
    label: string
}

export interface CustomerVoiceCarouselSlide {
    _key?: string
    logo?: image
    title?: string
    description?: string
    stats?: CustomerVoiceStat[]
    storyLink?: {
        label?: string
        url?: string
        openInNewTab?: boolean
    }
    media?: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
}

export interface CustomerVoiceCarouselBlockType extends BuilderBlockBase {
    _type: 'customerVoiceCarouselBlock'
    heading?: string
    slides?: CustomerVoiceCarouselSlide[]
    backgroundImage?: image
}

export interface WhoWeServeScrollCard {
    _key?: string
    icon?: image
    image?: image
    title: string
    tag?: string
    link?: {
        label?: string
        url?: string
        openInNewTab?: boolean
    }
}

export interface WhoWeServeScrollBlockType extends BuilderBlockBase {
    _type: 'whoWeServeScrollBlock'
    heading?: string
    cards?: WhoWeServeScrollCard[]
    backgroundImage?: image
}

export interface IntegrationNewBlockType extends BuilderBlockBase {
    _type: 'integrationNewBlock'
    heading?: string
    description?: string
    media?: {
        mediaType?: 'image' | 'video'
        image?: image
        videoUrl?: string
    }
    buttons?: BuilderButton[]
    backgroundImage?: image
}

export interface IndustryBadgesBlockType extends BuilderBlockBase {
    _type: 'industryBadgesBlock'
    title?: string
    badges?: Array<{
        _key?: string
        image?: string
        alt?: string
    }>
}

export interface ProblemStatementCard {
    _key?: string
    image?: image
    description?: string
}

export interface ProblemStatementBlockType extends BuilderBlockBase {
    _type: 'problemStatementBlock'
    heading: string
    subheading?: string
    cards?: ProblemStatementCard[]
}

export interface ImpactMetricsCard {
    _key: string
    value: number
    suffix?: string
    badge?: string
    title: string
    description?: string
    background?: string
}

export interface ImpactMetricsBlockType extends BuilderBlockBase {
    _type: 'impactMetricsBlock'
    eyebrow?: string
    heading: string
    subheading?: string
    media?: image
    includeAnimation?: boolean
    cards: ImpactMetricsCard[]
    buttons?: BuilderButton[]
}

export interface KeyNumberPanelCard {
    _key?: string
    label: string
    value: number
    suffix?: string
    description?: string
}

export interface KeyNumberPanelBlockType extends BuilderBlockBase {
    _type: 'keyNumberPanelBlock'
    heading?: string
    subheading?: string
    includeAnimation?: boolean
    cards?: KeyNumberPanelCard[]
}

export interface CircularProgressCard {
    _key?: string
    value: number
    suffix?: string
    title: string
    description?: string
    progress?: number
}

export interface CircularProgressBlockType extends BuilderBlockBase {
    _type: 'circularProgressBlock'
    heading: string
    subheading?: string
    includeAnimation?: boolean
    cards: CircularProgressCard[]
}

export interface TestimonialSlide {
    _key?: string
    quote: string
    name: string
    title?: string
    company?: string
    companylogo?: image
}

export interface TestimonialSliderBlockType extends BuilderBlockBase {
    _type: 'testimonialSliderBlock'
    heading?: string
    includeAnimation?: boolean
    slides: TestimonialSlide[]
}

export interface JumboCtaPanelBlockType extends BuilderBlockBase {
    _type: 'jumboCtaPanel'
    theme?: 'dark' | 'light'
    heading: string
    subheading?: string
    image?: image
    formId: string
}

export interface NewHeroBlockType extends BuilderBlockBase {
    _type: 'newHeroBlock'
    theme?: 'dark' | 'light'
    accentHeading: string
    heading: string
    body?: string
    image?: image
    buttons?: BuilderButton[]
    stats?: Array<{
        _key: string
        icon?: image
        label: string
        description?: string
    }>
}

export interface OrbitSnapItem {
    _key?: string
    label?: string
    title: string
    description: string
}

export interface OrbitSnapBlockType extends BuilderBlockBase {
    _type: 'orbitSnapBlock'
    heading: string
    subheading?: string
    items: OrbitSnapItem[]
}

export type DynamicPageBlock =
    | HeroBlockType
    | HeroPanelBlockType
    | TabbedPanelBlockType
    | CircularTabsBlockType
    | NewHeroBlockType
    | RichTextBlockType
    | MediaTextBlockType
    | MediaFeatureBlockType
    | MediaSplitBlockType
    | VideoPanelBlockType
    | CtaBannerBlockType
    | LogoGridBlockType
    | BenefitsBlockType
    | SimpleTitleCardBlockType
    | ResourceCardsBlockType
    | DualBenefitsBlockType
    | LogoPairBlockType
    | DownloadCtaBlockType
    | SimpleCtaPanelBlockType
    | InfoBannerBlockType
    | FloatingAvatarsBlockType
    | ModelCardsBlockType
    | ZalarisModelBlockType
    | DifferentiatorsBlockType
    | DifferentiatorsMediaBlockType
    | CustomerVoiceCarouselBlockType
    | WhoWeServeScrollBlockType
    | IntegrationNewBlockType
    | IndustryBadgesBlockType
    | ProblemStatementBlockType
    | ImpactMetricsBlockType
    | KeyNumberPanelBlockType
    | CircularProgressBlockType
    | TestimonialSliderBlockType
    | JumboCtaPanelBlockType
    | OrbitSnapBlockType

export interface DynamicPageType {
    _id: string
    title: string
    slug: { current: string }
    description?: string
    language?: string
    seo?: Seo
    builder?: DynamicPageBlock[]
}

export interface HRLandscapeType {
    title: string
    subtitle?: string
    description?: any
    image?: string
    alt?: string
    hubspotformid: string
    seo: Seo
}
export interface EUPayTransparencySurveyType {
    title?: string
    heroTitle: string
    content: PortableTextBlock[] // Assuming Wysiwyg is PortableText
    imageUrl?: string // <- string URL from GROQ
    imageAlt?: string // <- alt text from GROQ
    contactEmail: string
    zapierEvent: string
    seo: Seo
    enabled?: boolean
}
export interface zoomInfoUnSubscribeType {
    _id: string
    _type: string
    title: string
    description: PortableTextBlock
    image?: string
    alt?: string
    seo: Seo
    formId: string
}
export type SanityFile = {
    url?: string | null
    title?: string | null
    asset?: { originalFilename?: string | null } | null
}

// Add these near your other document interfaces
export interface Glossary {
    _id: string
    _type: 'glossary'
    word: string
    slug: string
    letterGroup:
        | 'a'
        | 'b'
        | 'c'
        | 'd'
        | 'e'
        | 'f'
        | 'g'
        | 'h'
        | 'i'
        | 'j'
        | 'k'
        | 'l'
        | 'm'
        | 'n'
        | 'o'
        | 'p'
        | 'q'
        | 'r'
        | 's'
        | 't'
        | 'u'
        | 'v'
        | 'w'
        | 'x'
        | 'y'
        | 'z'
        | '0'
        | '1'
        | '2'
        | '3'
        | '4'
        | '5'
        | '6'
        | '7'
        | '8'
        | '9'
    image?: {
        asset?: any
        alt?: string
        url?: string
    }
    description: any[] // Portable Text
    blogLinks?: {
        _key?: string
        title: string
        url: string
    }[]
    seo?: any
    locale?: string
}

export interface GlossaryListPageData {
    letter: string
    items: Glossary[]
}

export interface GlossaryLandingCMS {
    title?: string
    intro?: any[] // PT
    hero?: any
    seo?: any
    locale?: string
}

export interface GlossaryLetterCMS {
    letter: string
    title?: string
    intro?: any[] // PT
    seo?: any
    locale?: string
}

export interface GlossaryLandingPageData {
    letters: Array<{ key: string; count: number }>
    featured?: Glossary | null
    landing?: GlossaryLandingCMS | null
    items?: Glossary[]
}

export interface GlossaryListPageData {
    letter: string
    items: Glossary[]
    letterPage?: GlossaryLetterCMS | null
}
export interface Image {
    url: string
    alt?: string
    asset?: ImageAsset
}
export interface ClientType {
    _id: string
    name: string
    logo: Image
    imageCustomersStory?: Image
    hasStory: boolean
    customerStory?: {
        title: string
        description: string
        heroImage: Image
        employees?: number
    }
}

// KeyNumberItem from component
export interface KeyNumberItem {
    value: string // e.g., "150+"
    label: string
}

export interface KeyNumbersPanelType {
    title?: string // or heading
    numbers: KeyNumberItem[]
}

// Quote type (from schema/component)
export interface QuotePanelType {
    title?: string
    quote: string
    image?: Image
    customerName: string
    customerJobTitle: string
}

// Benefits item
export interface BenefitItem {
    icon?: {
        url: string
        alt?: string
    }
    title: string
    description: string
    panelStyle: 'default' | 'listed'
}

export interface BenefitsPanelType {
    title?: string
    description?: string
    benefits: BenefitItem[]
}

// Stat item
export interface StatItem {
    icon?: Image
    statFigure: string
    title: string
    description?: string
}

export interface StatsPanelType {
    title?: string
    description?: string
    items: StatItem[]
}

// Simple CTA
export interface SimpleCtaType {
    label: string
    url: string
    openInNewTab?: boolean
}

export interface SimpleCtaPanelType {
    title?: string
    description?: string
    buttons?: BuilderButton[]
    cta?: SimpleCtaType
    background?: 'light' | 'dark' | string
    variant?: 'standard' | 'wide'
}

// Module item
export interface ModuleItem {
    title: string
    content: PortableTextBlock[] // Assuming Wysiwyg is PortableText
    image?: Image
    alt?: string
}

export interface ModulePanelType {
    title?: string
    description?: string
    modules: ModuleItem[]
}

// Jumbo CTA
export interface JumboCtaType {
    title: string
    description?: string
    formId: string
    image?: Image
    alt?: string
}

// Customer Story Ref (for array)
export interface CustomerStoryRef {
    _key?: string
    _type?: string
    client?: Partial<Client>
    featured?: boolean
}

export type availableDocumentTypes =
    | 'cisionNews'
    | 'landingPage'
    | 'location'
    | 'offices'
    | 'clients'
    | 'productCategory'
    | 'productGroup'
    | 'product'
    | 'productCategoryV2'
    | 'productGroupV2'
    | 'productV2'
    | 'blog'
    | 'productOverview'
    | 'sustainability'
    | 'sustainabilityModule'
    | 'insights'
    | 'corporateGovernance'
    | 'investors'
    | 'announcement'
    | 'sponsorship'
    | 'companyOverview'
    | 'distributionProducts'
    | 'alliancesPartners'
    | 'reportPresentation'
    | 'boardManagementShare'
    | 'shareHolderCenter'
    | 'webinarLandingPage'
    | 'webinar'
    | 'pastWebinars'
    | 'pastEvents'
    | 'policies'
    | 'resource'
    | 'whoWeServe'
    | 'industryPage'
    | 'whyInvestInZalaris'
    | 'debtFinancing'
    | 'getInTouch'
    | 'newsletter'
    | 'person'
    | 'thankYou'
    | 'thankYouforfeedback'
    | 'youropinionisimportant'
    | 'legalnotice'
    | 'hrLandscape'
    | 'zoomInfoUnSubscribe'
    | 'luggageTag'
    | 'euPayTransparencySurvey'
    | 'glossary'
    | 'dynamicPage'

export type DocumentTypeMappings = {
    cisionNews: NewsListProps
    page: PageType
    landingPage: LandingPageType
    location: Location
    offices: Offices
    clients: Client
    productCategory: CategoryType
    productGroup: ProductGroupType
    product: ProductType

    productCategoryV2: CategoryTypeV2
    productGroupV2: ProductGroupTypeV2
    productV2: ProductTypeV2

    blog: Blog
    productOverview: ProductOverviewType
    sustainability: SustainabilityType
    sustainabilityModule: SustainabilityModuleType
    corporateGovernance: ICorporateGovernance
    insights: Insights
    investors: Investors
    announcement: Announcement
    sponsorship: Sponsorship
    companyOverview: CompanyOverviewType
    distributionProducts: DistributionProductsType
    alliancesPartners: AlliancesPartnerTypes
    reportPresentation: ReportPresentationType
    boardManagementShare: BoardManagementShare
    shareHolderCenter: IShareHolderCenterProps
    webinarLandingPage: WebinarLandingPageType
    webinar: WebinarType
    pastWebinars: PastWebinarPageType
    pastEvents: PastWebinarPageType
    policies: PoliciesType
    resource: Blog
    whoWeServe: whoWeServeTypes
    industryPage: industryPageTypes
    whyInvestInZalaris: WhyInvestInZalarisType
    debtFinancing: WhyInvestInZalarisType
    getInTouch: IR_ContactTypes
    newsletter: IR_ContactTypes
    person: Person
    thankYou: ThankYouType
    thankYouforfeedback: ThankYouforfeedbackType
    youropinionisimportant: YourOpinonMattersType
    legalnotice: legalnoticeType
    hrLandscape: HRLandscapeType
    zoomInfoUnSubscribe: zoomInfoUnSubscribeType
    luggageTag: luggageTagType
    GlobalCtaType: GlobalCtaType
    euPayTransparencySurvey: EUPayTransparencySurveyType
    glossary: Glossary
    dynamicPage: DynamicPageType
}
