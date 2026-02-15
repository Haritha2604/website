import { Head, WideLayout } from 'components'
import Seo from 'components/Seo'
import type { DynamicPageType, Navigation_V2 } from 'lib/types'

import BlockRenderer from './BlockRenderer'

interface Props {
  page: DynamicPageType
  navigation: Navigation_V2
  preview?: boolean
  loading?: boolean
}

const ModularPageTemplate = ({ page, navigation, preview, loading }: Props) => {
  if (!page) return null

  return (
    <>
      <Seo seo={page.seo} defaultTitle={page.title} />
      <Head
        navigation={navigation}
        title={page.seo?.title || page.title}
        description={page.seo?.description || page.description}
      />
      <WideLayout navigation={navigation} preview={preview} loading={loading}>
        <BlockRenderer blocks={page.builder} />
      </WideLayout>
    </>
  )
}

export default ModularPageTemplate
