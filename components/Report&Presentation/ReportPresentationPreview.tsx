import type { Navigation_V2, ReportPresentationType } from 'lib/types'

import ReportPresentationPageTemplate from './ReportPresentationPageTemplate'

interface PageProps {
  page: ReportPresentationType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function ReportPresentationPreview(props: PageProps) {
  return (
    <ReportPresentationPageTemplate
      preview={true}
      loading={false}
      navigation={props.navigation}
      draftMode={props.draftMode}
      page={props.page}
    />
  )
}
