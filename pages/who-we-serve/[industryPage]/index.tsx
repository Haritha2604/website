import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { industryPageTypes, Navigation_V2, SharedTemplateProps } from 'lib/types'
import type { GetServerSideProps } from 'next'
import IndustryPagePreview from '@/components/IndustryPage/IndustryPagePreview'
import IndustryPageTemplate from '@/components/IndustryPage/IndustryPageTemplate'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedTemplateProps {
  pageContent: industryPageTypes
  navigation: Navigation_V2
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, pageContent, draftMode } = props

  if (draftMode) {
    return (
      <IndustryPagePreview page={pageContent} navigation={navigation} draftMode={props.draftMode} />
    )
  }
  return (
    <IndustryPageTemplate page={pageContent} navigation={navigation} draftMode={props.draftMode} />
  )
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params = {}, preview = false, req } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)

    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'industryPage',
        Array.isArray(params.industryPage)
          ? params.industryPage[0]
          : 'who-we-serve/' + params.industryPage || '',
        locale,
        client,
      ) as Promise<industryPageTypes>,
    ])

    if (!content || !navigation || !content.slug) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        pageContent: content,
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
