import BlogLandingPageTemplate from 'components/Blog/BlogLandingPageTemplate'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getBlogPage, getClient, getMenus } from 'lib/sanity.client'
import type { BlogLandingPageProps } from 'lib/types'
import { GetStaticProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

export default function BlogLandingPage(props: BlogLandingPageProps) {
  const { navigation, draftMode, content } = props

  return (
    <BlogLandingPageTemplate
      navigation={navigation}
      content={content}
      draftMode={props.draftMode}
    />
  )
}

export const getStaticProps: GetStaticProps<BlogLandingPageProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getBlogPage(client, locale),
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
        draftMode: preview,
        token: preview ? readToken : '',
      },
      revalidate: DEFAULT_REVALIDATE,
    }
  } catch (error) {
    console.error('Error fetching blog data:', error)
    return {
      notFound: true,
    }
  }
}
