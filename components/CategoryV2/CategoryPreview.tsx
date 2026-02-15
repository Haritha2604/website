import type { CategoryTemplatePropsV2, CategoryTypeV2, Navigation_V2 } from 'lib/types'

import CategoryPageTemplateV2 from './CategoryPageTemplateV2'

interface PageProps {
  page: CategoryTypeV2
  navigation: Navigation_V2
  draftMode: boolean
}

export default function CategoryPreview(props: PageProps) {
  const templateProps: CategoryTemplatePropsV2 = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <CategoryPageTemplateV2 {...templateProps} />
}
