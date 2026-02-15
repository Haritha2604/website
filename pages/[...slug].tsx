import ModularPageTemplate from 'components/ModularPage/ModularPageTemplate'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getDynamicPageBySlug, getDynamicPageSlugs, getMenus } from 'lib/sanity.client'
import type { DynamicPageType, Navigation_V2 } from 'lib/types'
import type { GetStaticPaths, GetStaticProps } from 'next'

import type { SharedPageProps } from './_app'

interface PageProps extends SharedPageProps {
  page: DynamicPageType
  navigation: Navigation_V2
}

interface Params {
  [key: string]: string | string[] | undefined
  slug?: string[] | string
}

const DynamicPage = ({ page, navigation, draftMode }: PageProps) => {
  return <ModularPageTemplate page={page} navigation={navigation} preview={draftMode} />
}

export default DynamicPage

export const getStaticPaths: GetStaticPaths<Params> = async () => {
  const entries = await getDynamicPageSlugs()
  const paths =
    entries
      ?.filter((entry) => Boolean(entry.slug))
      .map((entry) => ({
        params: {
          slug: entry.slug.split('/').filter(Boolean) as string[],
        },
        locale: entry.language,
      })) || []

  return {
    paths,
    fallback: 'blocking',
  }
}

export const getStaticProps: GetStaticProps<PageProps, Params> = async (ctx) => {
  const { preview = false, locale = 'en' } = ctx
  const slugParam = ctx.params?.slug
  const slug = Array.isArray(slugParam) ? slugParam.join('/') : slugParam || ''

  if (!slug) {
    return { notFound: true }
  }

  const client = getClient(preview ? { token: readToken } : undefined)

  const [navigation, page] = await Promise.all([
    getMenus(client, locale),
    getDynamicPageBySlug(slug, locale, client),
  ])

  if (!page || !navigation) {
    return { notFound: true }
  }

  return {
    props: {
      page,
      navigation,
      draftMode: preview,
      token: preview ? readToken : '',
    },
    revalidate: DEFAULT_REVALIDATE, // Use shared ISR window to reduce revalidate churn
  }
}
