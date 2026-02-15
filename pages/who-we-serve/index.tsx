import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus, getNewsFromCision } from 'lib/sanity.client'
import type { Navigation_V2, whoWeServeTypes } from 'lib/types'
import type { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import WhoWeServeLandingPageTemplate from '@/components/WhoWeServeLandingPage/WhoWeServeLandingPageTemplate'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  content: whoWeServeTypes
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function Page(props: PageProps) {
  const { content, navigation, draftMode } = props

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
    <WhoWeServeLandingPageTemplate
      content={content}
      navigation={navigation}
      pageType="who-we-serve"
    />
  )
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  const locale = getLocaleFromContext(ctx)

  const [navigation, content] = await Promise.all([
    getMenus(client, locale),
    getContent('whoWeServe', undefined, locale, client) as Promise<whoWeServeTypes>,
    getNewsFromCision(),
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
      draftMode: preview,
      token: preview ? readToken : '',
    },
    revalidate: DEFAULT_REVALIDATE,
  }
}
