import type {
  AlliancesPartnersTemplateProps,
  AlliancesPartnerTypes,
  Navigation_V2,
} from 'lib/types'

import AlliancesPartnersPageTemplate from './AlliancesPartnersPageTemplate'

interface PageProps {
  page: AlliancesPartnerTypes
  navigation: Navigation_V2
  draftMode: boolean
}

export default function AlliancePartnersPreview(props: PageProps) {
  const templateProps: AlliancesPartnersTemplateProps = {
    preview: true,
    loading: false,
    navigation: props.navigation,
    draftMode: props.draftMode,
    page: props.page,
  }

  return <AlliancesPartnersPageTemplate {...templateProps} />
}
