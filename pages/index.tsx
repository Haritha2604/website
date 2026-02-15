import MainLandingPageTemplate from 'components/MainLandingPage/MainLandingPageTemplate'
import { Release } from 'lib/CisionTypes'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getContent,
  getMenus,
  getNewsFromCision,
  getNewsFromCisionGerman,
} from 'lib/sanity.client'
import type { LandingPageType, Navigation_V2 } from 'lib/types'
import { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  content: LandingPageType
  newsData: {
    Releases: Release[]
  }
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function Page(props: PageProps) {
  const { content, navigation, draftMode, newsData } = props

  if (draftMode)
    return (
      <MainLandingPageTemplate
        content={content}
        navigation={navigation}
        news={newsData?.Releases}
      />
    )

  return (
    <MainLandingPageTemplate content={content} navigation={navigation} news={newsData?.Releases} />
  )
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  const [navigation, content, newsData] = await Promise.all([
    getMenus(client, locale),
    // Fetch the root landing page by slug. Replace 'home' if your slug differs.
    getContent('landingPage', undefined, locale, client) as Promise<LandingPageType>,
    locale === 'de' ? getNewsFromCisionGerman() : getNewsFromCision(),
  ])

  if (!navigation || !content) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      content,
      navigation,
      newsData: newsData || { Releases: [] },
      draftMode: preview,
      token: preview ? readToken : '',
    },
    revalidate: DEFAULT_REVALIDATE,
  }
}
