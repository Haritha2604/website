import type { Navigation_V2, ProductTypeV2 } from 'lib/types'

import ProductPageTemplateV2 from './ProductPageTemplateV2'

interface PageProps {
  page: ProductTypeV2
  navigation: Navigation_V2
  draftMode: boolean
  categoryData: any
}

export default function ProductPreview(props: PageProps) {
  return (
    <ProductPageTemplateV2
      preview={true}
      loading={false}
      navigation={props.navigation}
      draftMode={props.draftMode}
      page={props.page}
      categoryData={props.categoryData}
      params={{} as any}
      groupData={{} as any}
    />
  )
}
