import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { CategoryTypeV2, Navigation_V2, ProductGroupTypeV2, ProductTypeV2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import ProductPageTemplate from '@/components/ProductsV2/ProductPageTemplateV2'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface PageProps extends SharedPageProps {
  pageContent: ProductTypeV2
  navigation: Navigation_V2
  params: Query
  groupData: ProductGroupTypeV2
  categoryData: CategoryTypeV2
}
interface Query {
  [key: string]: string
}

export default function ProductSlugRoute(props: PageProps) {
  const { navigation, pageContent, draftMode, groupData, categoryData } = props

  // Uncomment if draft mode is required
  // if (draftMode) {
  //     return (
  //         <ProductPreview
  //             page={pageContent}
  //             params={props.params}
  //             groupData={groupData}
  //             draftMode={props.draftMode}
  //         />
  //     );
  // }

  return <ProductPageTemplate page={pageContent} {...props} />
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  try {
    const [navigation, content, groupData, categoryData] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'productV2',
        Array.isArray(params.productV2) ? params.productV2[0] : params.productV2,
        locale,
        client,
      ) as Promise<ProductTypeV2>,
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
          : 'managed-services/' + params.categoryV2 || '',
        locale,
        client,
      ) as Promise<CategoryTypeV2>,
    ])

    // Check if content exists and has required fields
    if (!content || !content.name || !content.slug) {
      // console.log('Product not found:', params.productV2)
      return {
        notFound: true,
      }
    }

    const normalize = (value?: string) => (value || '').toString().replace(/^\/+|\/+$/g, '')
    const paramToString = (value: string | string[] | undefined) =>
      Array.isArray(value) ? value[0] : value || ''

    const productCategorySlug = normalize(
      (content as any)?.productCategory?.[0]?.slug ||
        (content as any)?.ProductCategory?.[0]?.slug?.current ||
        (content as any)?.ProductCategory?.[0]?.slug,
    )
    const productGroupSlug = normalize(
      (content as any)?.productGroup?.[0]?.slug ||
        (content as any)?.productGroup?.[0]?.slug?.current,
    )

    const requestedCategorySlug = normalize(`managed-services/${paramToString(params.categoryV2)}`)
    const requestedGroupSlug = normalize(paramToString(params.groupV2))

    if (productGroupSlug && requestedGroupSlug && productGroupSlug !== requestedGroupSlug) {
      return { notFound: true }
    }

    if (
      productCategorySlug &&
      requestedCategorySlug &&
      productCategorySlug !== requestedCategorySlug
    ) {
      return { notFound: true }
    }

    if (!groupData || !groupData.name || !groupData.slug) {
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
        categoryData: categoryData as CategoryTypeV2,
        groupData: groupData as ProductGroupTypeV2,
        pageContent: content as ProductTypeV2,
        params: params as Query,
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
