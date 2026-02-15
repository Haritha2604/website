import { Release } from 'lib/CisionTypes'
import type { LandingPageType, Navigation_V2 } from 'lib/types'
import type { SharedPageProps } from 'pages/_app'

import MainLandingPageTemplate from './MainLandingPageTemplate'

interface PageProps extends SharedPageProps {
  landingPage: LandingPageType
  navigation: Navigation_V2
  news: Release[]
}

export default function LandingPagePreview(props: PageProps) {
  return (
    <MainLandingPageTemplate
      preview
      loading={false}
      content={props.landingPage}
      navigation={props.navigation}
      news={props.news}
    />
  )
}
