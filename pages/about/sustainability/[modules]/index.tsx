import SustainabilityModuleTemplate from 'components/SustainabilityModule/sustainabilityModuleTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import { Navigation_V2, SustainabilityModuleType, SustainabilityType } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import buildSlug from 'utils/buildUrl'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProp extends SharedPageProps {
  content: SustainabilityModuleType
  navigation: Navigation_V2
  groups: SustainabilityType
}

export default function ProjectSlugRoute(props: PageProp) {
  const { navigation, content, draftMode, groups } = props

  return (
    <SustainabilityModuleTemplate
      navigation={navigation}
      page={content}
      groups={groups}
      draftMode={props.draftMode}
    />
  )
}

export const getServerSideProps: GetServerSideProps<PageProp> = async (ctx) => {
  const { params, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content, groups] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'sustainabilityModule',
        buildSlug({
          page: 'sustainabilityModule',
          params: { slug: params?.modules as string },
        }),
        locale,
        client,
      ) as Promise<SustainabilityModuleType>,
      getContent('sustainability', undefined, locale, client) as Promise<SustainabilityType>,
    ])

    if (!content || !content.slug) {
      return { notFound: true }
    }

    return {
      props: {
        content,
        groups,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    return { notFound: true }
  }
}
