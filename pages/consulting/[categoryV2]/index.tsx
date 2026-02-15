import CategoryPageTemplate from 'components/CategoryV2/CategoryPageTemplateV2'
import CategoryPreview from 'components/CategoryV2/CategoryPreview'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { CategoryTypeV2, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'
interface PageProps extends SharedPageProps {
  pageContent: CategoryTypeV2
  navigation: Navigation_V2
}
interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, pageContent, draftMode } = props

  if (draftMode) {
    return (
      <CategoryPreview page={pageContent} navigation={navigation} draftMode={props.draftMode} />
    )
  }
  return (
    <CategoryPageTemplate page={pageContent} navigation={navigation} draftMode={props.draftMode} />
  )
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  try {
    const slugPart = Array.isArray(params.categoryV2)
      ? params.categoryV2[0]
      : String(params.categoryV2 || '')
    const fullSlug = slugPart ? `consulting/${slugPart}` : ''
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('productCategoryV2', fullSlug, locale, client) as Promise<CategoryTypeV2>,
    ])

    // Check if content exists and has required fields
    if (!content || !content.name || !content.slug) {
      // console.log('Category not found:', params.categoryV2)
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
