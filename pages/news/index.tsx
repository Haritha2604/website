import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getContent,
  getMenus,
  getNewsFromCision,
  getNewsFromCisionGerman,
} from 'lib/sanity.client'
import type { Navigation_V2, NewsListProps } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import CommonListingTemplate from '@/components/CommonListingTemplate/CommonListingTemplate'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface NewsProps extends SharedPageProps {
  news: NewsListProps
  navigation: Navigation_V2
  newsData: any
}

interface Query {
  [key: string]: string
}

export default function News(props: NewsProps) {
  const { newsData, news, navigation, draftMode } = props

  return (
    <CommonListingTemplate
      navigation={navigation}
      title={'News'}
      people={news.people || []}
      draftMode={draftMode}
      items={newsData?.Releases || []}
      slug="news"
      itemsPerPage={news.itemsPerPage || 10}
      seo={news.seo}
    />
  )
}

export const getServerSideProps: GetServerSideProps<NewsProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, newsData, news] = await Promise.all([
      getMenus(client, locale),
      locale === 'de' ? getNewsFromCisionGerman() : getNewsFromCision(),
      getContent('cisionNews', undefined, locale, client) as Promise<any>,
    ])

    if (!navigation || !news || !newsData) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        news,
        newsData,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching news data:', error)

    return {
      notFound: true,
    }
  }
}
