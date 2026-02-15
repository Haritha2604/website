import type { Location, Navigation_V2 } from 'lib/types'

import LocationPageTemplate from './LocationPageTemplate'

interface PageProps {
  page: Location
  navigation: Navigation_V2
  draftMode: boolean
}

export default function LocationPagePreview(props: PageProps) {
  return (
    <LocationPageTemplate
      preview={true}
      loading={false}
      navigation={props.navigation}
      draftMode={props.draftMode}
      content={props.page}
      locations={[]}
      offices={{} as any}
    />
  )
}
