import type { BlogLandingPageType, Navigation_V2 } from 'lib/types'

import BlogLandingPageTemplate from './BlogLandingPageTemplate'

interface PageProps {
  page: BlogLandingPageType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function BlogLandingPagePreview(props: PageProps) {
  return (
    <BlogLandingPageTemplate
      preview={true}
      loading={false}
      navigation={props.navigation}
      draftMode={props.draftMode}
      content={props.page as any}
    />
  )
}
