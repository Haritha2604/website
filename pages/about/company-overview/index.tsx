import CompanyOverviewPageTemplate from 'components/CompanyOverview/CompanyOverviewPageTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { CompanyOverviewType, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  pageContent: CompanyOverviewType
  navigation: Navigation_V2
}
interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, pageContent, draftMode } = props

  return <CompanyOverviewPageTemplate page={pageContent} {...props} />
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)

    const [navigation, pageContent] = await Promise.all([
      getMenus(client, locale),
      getContent('companyOverview', undefined, locale, client) as Promise<CompanyOverviewType>,
    ])

    if (!pageContent) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        pageContent,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching data:', error)

    return {
      notFound: true,
    }
  }
}
