import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenus, getResourceLibraryPage } from 'lib/sanity.client'
import type { BlogLandingPageProps } from 'lib/types'
import { GetStaticProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

import ResourceLandingPageTemplate from '../../../../components/ResourceLibrary/ResourceLandingPageTemplate'

export default function BlogLandingPage(props: BlogLandingPageProps) {
  const { navigation, draftMode, content } = props

  return (
    <ResourceLandingPageTemplate
      navigation={navigation}
      content={content}
      draftMode={props.draftMode}
    />
  )
}

export const getStaticProps: GetStaticProps<BlogLandingPageProps> = async (ctx) => {
  const { draftMode = false, params = {} } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getResourceLibraryPage(client, locale),
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content: content,
        navigation,
        draftMode,
        token: draftMode ? readToken : '',
      },
      revalidate: DEFAULT_REVALIDATE,
    }
  } catch (error) {
    console.error('Error fetching resource library data:', error)
    return {
      notFound: true,
    }
  }
}
