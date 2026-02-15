import type { Navigation_V2, SustainabilityTemplateProps, SustainabilityType } from 'lib/types'

import SustainabilityPageTemplate from './SustainabilityPageTemplate'

interface PageProps {
  page: SustainabilityType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function SustainabilityPreview(props: PageProps) {
  const templateProps: SustainabilityTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <SustainabilityPageTemplate {...templateProps} />
}
