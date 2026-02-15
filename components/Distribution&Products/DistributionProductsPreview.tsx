import type {
  DistributionProductsTemplateProps,
  DistributionProductsType,
  Navigation_V2,
} from 'lib/types'

import DistributionProductsPageTemplate from './DistributionProductsPageTemplate'

interface PageProps {
  page: DistributionProductsType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function DistributionProductsPreview(props: PageProps) {
  const templateProps: DistributionProductsTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <DistributionProductsPageTemplate {...templateProps} />
}
