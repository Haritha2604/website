import { BlogPreview, BlogTemplate } from 'components/Blog'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import { Blog, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface BlogProp extends SharedPageProps {
  content: Blog
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: BlogProp) {
  const { navigation, content, draftMode } = props

  if (draftMode) {
    return <BlogPreview page={content} navigation={navigation} />
  }

  return <BlogTemplate page={content} navigation={navigation} />
}

export const getServerSideProps: GetServerSideProps<BlogProp> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const locale = getLocaleFromContext(ctx)
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('blog', params.slug as string, locale, client) as Promise<Blog>,
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }
    const blogSilo = content.blogCategorySilo || 'branding'
    const allowedSilo = blogSilo === 'branding' || blogSilo === 'managed-services'
    if (!allowedSilo) {
      const destinationSilo = blogSilo === 'consulting' ? 'consulting' : 'managed-services'
      return {
        redirect: {
          destination: `/${destinationSilo}/resources/blog/${params.slug as string}`,
          permanent: true,
        },
      }
    }

    return {
      props: {
        content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching blog data:', error)
    return {
      notFound: true,
    }
  }
}
