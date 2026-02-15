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
import type { Investors, LandingPageType, Navigation_V2 } from 'lib/types'
import { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import OutsourcingLandingPageTemplate from '@/components/OutsourcingLandingPage/OutsourcingLandingPageTemplate'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  content: LandingPageType
  navigation: Navigation_V2
  investors: Investors
  newsData: {
    Releases: Release[]
  }
}

interface Query {
  [key: string]: string
}

export default function Page(props: PageProps) {
  const { content, navigation, draftMode, investors, newsData } = props

  // if (draftMode) {
  //     return (
  //         <LandingPagePreview
  //             landingPage={content}
  //             settings={settings}
  //             draftMode
  //             token={readToken}
  //         />
  //     )
  // }

  return (
    <OutsourcingLandingPageTemplate
      content={content}
      navigation={navigation}
      news={newsData?.Releases || []}
      pageType="managed-services"
    />
  )
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)

  const [navigation, content, investors, newsData] = await Promise.all([
    getMenus(client, locale),
    getContent('landingPage', undefined, locale, client) as Promise<LandingPageType>,
    getContent('investors') as Promise<Investors>,
    locale === 'de' ? getNewsFromCisionGerman() : getNewsFromCision(),
  ])

  if (!navigation || !content || !investors) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      content,
      navigation,
      investors,
      newsData: newsData || { Releases: [] },
      draftMode: preview,
      token: preview ? readToken : '',
    },
    revalidate: DEFAULT_REVALIDATE,
  }
}
