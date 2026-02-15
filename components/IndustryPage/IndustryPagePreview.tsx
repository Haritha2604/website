import type { industryPageTypes, Navigation_V2 } from 'lib/types'

import IndustryPageTemplate from './IndustryPageTemplate'

interface PageProps {
  page: industryPageTypes
  navigation: Navigation_V2
  draftMode: boolean
}

export default function IndustryPagePreview(props: PageProps) {
  return (
    <IndustryPageTemplate
      page={props.page}
      navigation={props.navigation}
      draftMode={props.draftMode}
    />
  )
}
