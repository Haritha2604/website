type ParentType = {
  hasSubMenu?: boolean
  hasSecondarySubMenus?: boolean
  pageLinkType: string
  siteOptions: string
  page: string
  hasSubMenus: boolean
  linkType: string
  hasMainMenuLandingPage: boolean
  hasSubMenuLandingPage?: boolean
}

type PreviewSelection = {
  title?: string
}

type FieldConfig = {
  name: string
  title: string
  type: string
  description?: string
  hidden?: (props: { parent: ParentType }) => boolean
  options?: {
    list?: Array<{ title: string; value: string }>
    layout?: string
  }
  initialValue?: boolean
  to?: Array<{ type: string }>
  of?: Array<any>
  fields?: Array<FieldConfig>
  validation?: (Rule: any) => any
}
