import snakeCaseToNormal from 'utils/snakeCaseToNormal'

import pageUrlsList from './pageUrlsList'

type ParentType = {
  hasSubMenus: boolean
  hasSecondarySubMenus?: boolean
  pageLinkType: string
  siteOptions: string
  outsourcingSlug?: string
  corporateSlug?: string
  consultingSlug?: string
  page: string
  linkType: string
  hasMainMenuLandingPage: boolean
}
const menusList = (
  name: string,
  hiddenCondition?: (arg: { parent: ParentType | null }) => boolean,
  shouldShowHighlight: boolean = false,
) => ({
  name: name,
  title: snakeCaseToNormal(name),
  type: 'object',
  hidden: hiddenCondition,
  fields: [
    {
      name: 'isHighlighted',
      title: 'Highlight',
      type: 'boolean',
      initialValue: false,
      hidden: () => !shouldShowHighlight,
    },
    {
      name: 'linkType',
      title: 'Link Type',
      description: 'Reference page includes product group and Product Category',
      type: 'string',
      options: {
        list: [
          {
            title: 'Page',
            value: 'page',
          },
          {
            title: 'Reference Page',
            value: 'referencePage',
          },
          {
            title: 'External Link',
            value: 'externalLink',
          },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    },
    {
      name: 'page',
      title: 'Page',
      type: 'string',
      hidden: ({ parent }: { parent: ParentType }) => parent?.linkType !== 'page',
      options: { list: pageUrlsList },
    },
    {
      name: 'referencePage',
      title: 'Reference Page',
      type: 'reference',
      hidden: ({ parent }: { parent: ParentType }) => parent?.linkType !== 'referencePage',
      to: [
        { type: 'sustainabilityModule' },
        { type: 'productV2' },
        { type: 'productGroupV2' },
        { type: 'productCategoryV2' },
        { type: 'industryPage' },
      ],
      options: {
        filter: ({ document }: { document: any }) => ({
          filter: 'language == $lang',
          params: { lang: document?.language },
        }),
      },
    },
    {
      name: 'externalLink',
      title: 'External Link',
      type: 'url',
      hidden: ({ parent }: { parent: ParentType }) => parent?.linkType !== 'externalLink',
    },
  ],
})

export { menusList }
