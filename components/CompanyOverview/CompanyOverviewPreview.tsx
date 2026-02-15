import type { CompanyOverviewTemplateProps, CompanyOverviewType, Navigation_V2 } from 'lib/types'

import CompanyOverviewPageTemplate from './CompanyOverviewPageTemplate'

interface PageProps {
  page: CompanyOverviewType
  navigation: Navigation_V2
  draftMode: boolean
}

export default function CompanyOverviewPreview(props: PageProps) {
  const templateProps: CompanyOverviewTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <CompanyOverviewPageTemplate {...templateProps} />
}
