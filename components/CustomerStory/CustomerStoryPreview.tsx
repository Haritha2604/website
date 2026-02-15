import type { Client, CustomerStoryPageTemplateProps, Navigation_V2 } from 'lib/types'

import CustomerStoryPageTemplate from '../CustomerPage/CustomerStoryPageTemplate'

interface PageProps {
  page: Client
  navigation: Navigation_V2
  draftMode: boolean
}

export default function CustomerStoryPreview(props: PageProps) {
  const templateProps: CustomerStoryPageTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <CustomerStoryPageTemplate {...templateProps} />
}
