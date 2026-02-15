import type { GroupTemplatePropsV2, Navigation_V2, ProductGroupTypeV2, Query } from 'lib/types'

import GroupPageTemplateV2 from './GroupPageTemplateV2'

interface PageProps {
  page: ProductGroupTypeV2
  navigation: Navigation_V2
  draftMode: boolean
  categoryData: any
  params: Query
}

export default function GroupPreview(props: PageProps) {
  const templateProps: GroupTemplatePropsV2 = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
    categoryData: props.categoryData,
    params: props.params,
  }

  return <GroupPageTemplateV2 {...templateProps} />
}
