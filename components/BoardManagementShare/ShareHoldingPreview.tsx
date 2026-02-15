import type {
  BoardManagementShare,
  BoardManagementShareTemplateProps,
  Navigation_V2,
} from 'lib/types'

import ShareHoldingPageTemplate from './ShareHoldingPageTemplate'

interface PageProps {
  page: BoardManagementShare
  navigation: Navigation_V2
  draftMode: boolean
}

export default function ShareHoldingPreview(props: PageProps) {
  const templateProps: BoardManagementShareTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <ShareHoldingPageTemplate {...templateProps} />
}
