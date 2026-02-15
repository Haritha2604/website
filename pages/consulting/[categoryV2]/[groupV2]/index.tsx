import GroupPageTemplate from 'components/GroupsV2/GroupPageTemplateV2'
import GroupPreview from 'components/GroupsV2/GroupPreview'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { CategoryTypeV2, Navigation_V2, ProductGroupTypeV2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  content: ProductGroupTypeV2
  categoryData: CategoryTypeV2
  navigation: Navigation_V2
  params: Query
}
interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, content, draftMode, categoryData, params } = props

  if (draftMode) {
    return (
      <GroupPreview
        page={content}
        navigation={navigation}
        categoryData={categoryData}
        draftMode={props.draftMode}
        params={params}
      />
    )
  }

  return (
    <GroupPageTemplate
      page={content}
      navigation={navigation}
      params={params}
      categoryData={categoryData}
      draftMode={props.draftMode}
    />
  )
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const locale = getLocaleFromContext(ctx)
  const client = getClient(preview ? { token: readToken } : undefined)
  try {
    const [navigation, content, categoryData] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'productGroupV2',
        Array.isArray(params.groupV2) ? params.groupV2[0] : params.groupV2,
        locale,
        client,
      ) as Promise<ProductGroupTypeV2>,
      getContent(
        'productCategoryV2',
        Array.isArray(params.categoryV2)
          ? params.categoryV2[0]
          : 'consulting/' + params.categoryV2 || '',
        locale,
        client,
      ) as Promise<CategoryTypeV2>,
    ])

    // Check if content exists and has required fields (same as managed-services)
    if (!content || !content.name || !content.slug) {
      // console.log('Group not found:', params.groupV2)
      return {
        notFound: true,
      }
    }

    if (!categoryData || !categoryData.name || !categoryData.slug) {
      // console.log('Category not found:', params.categoryV2)
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        categoryData,
        navigation,
        params: params as Query,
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
