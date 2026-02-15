import type { Navigation_V2, WebinarType } from 'lib/types'

import WebinarTemplate from './WebinarTemplate'

interface PageProps {
  page: WebinarType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function WebinarPreview(props: PageProps) {
  return (
    <WebinarTemplate
      preview={true}
      loading={false}
      navigation={props.navigation}
      draftMode={props.draftMode}
      page={props.page}
    />
  )
}
