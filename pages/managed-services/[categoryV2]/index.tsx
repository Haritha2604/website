import CategoryPageTemplate from 'components/CategoryV2/CategoryPageTemplateV2'
import CategoryPreview from 'components/CategoryV2/CategoryPreview'
import ModularPageTemplate from 'components/ModularPage/ModularPageTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getDynamicPageBySlug, getMenus } from 'lib/sanity.client'
import type { CategoryTypeV2, DynamicPageType, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'
interface PageProps extends SharedPageProps {
  pageContent?: CategoryTypeV2
  marketingPage?: DynamicPageType | null
  navigation: Navigation_V2
}
interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { navigation, pageContent, marketingPage, draftMode } = props

  if (marketingPage) {
    return <ModularPageTemplate page={marketingPage} navigation={navigation} preview={draftMode} />
  }

  if (draftMode) {
    return (
      <CategoryPreview
        page={pageContent as CategoryTypeV2}
        navigation={navigation}
        draftMode={props.draftMode}
      />
    )
  }
  return (
    <CategoryPageTemplate
      page={pageContent as CategoryTypeV2}
      navigation={navigation}
      draftMode={props.draftMode}
    />
  )
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  try {
    const segment = Array.isArray(params.categoryV2)
      ? params.categoryV2[0]
      : (params.categoryV2 as string)

    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'productCategoryV2',
        Array.isArray(params.categoryV2)
          ? params.categoryV2[0]
          : 'managed-services/' + params.categoryV2 || '',
        locale,
        client,
      ) as Promise<CategoryTypeV2>,
    ])

    // Check if content exists and has required fields
    if (!content || !content.name || !content.slug) {
      const marketingPage = await getDynamicPageBySlug(
        `managed-services/${segment}`,
        locale,
        client,
      )

      if (marketingPage) {
        return {
          props: {
            marketingPage,
            navigation,
            draftMode: preview,
            token: preview ? readToken : '',
          },
        }
      }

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
