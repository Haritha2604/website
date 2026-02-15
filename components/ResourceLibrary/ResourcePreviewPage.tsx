import type { Blog, Navigation_V2 } from 'lib/types'

import ResourceTemplate, { BlogTemplateProps } from './ResourceTemplate'

interface PageProps {
  page: Blog
  navigation: Navigation_V2
  draftMode: boolean
}

export default function ResourcePreviewPage(props: PageProps) {
  const templateProps: BlogTemplateProps = {
    preview: true,
    loading: false,
    page: props.page,
    navigation: props.navigation,
  }

  return <ResourceTemplate {...templateProps} />
}
