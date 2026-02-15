import GeneralArticleTemplate from 'components/GeneralArticleTemplate/GeneralArticleTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Investors, ShareHolderCenterProps } from 'lib/types'
import { GetServerSideProps } from 'next'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export default function ShareHolderCenter(props: ShareHolderCenterProps) {
  const { navigation, draftMode, page } = props
  const { primaryInsiders, generalMeetings, dividends, analystCoverage, shareRegisterAndAdvisors } =
    page

  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (pathname?.includes('/primary_insiders')) {
      router.push(primaryInsiders.externalLink)
    }
  }, [pathname, primaryInsiders.externalLink, router])

  let pageContent = null
  if (pathname?.includes('/general-meetings')) {
    pageContent = generalMeetings
  } else if (pathname?.includes('/dividends')) {
    pageContent = dividends
  } else if (pathname?.includes('/analyst-coverage')) {
    pageContent = analystCoverage
  } else if (pathname?.includes('/share-registrar-and-advisors')) {
    pageContent = shareRegisterAndAdvisors
  } else return null

  return (
    <GeneralArticleTemplate
      navigation={navigation}
      draftMode={draftMode}
      leftColumn={pageContent.leftColumn}
      rightColumn={pageContent.rightColumn}
      sidebarMenus={page.sidebarMenu}
      seo={pageContent.seo}
    />
  )
}

export const getServerSideProps: GetServerSideProps<ShareHolderCenterProps> = async (ctx) => {
  const { preview = false, params } = ctx
  const validPaths = [
    'general-meetings',
    'dividends',
    'analyst-coverage',
    'share-registrar-and-advisors',
    'primary_insiders',
  ]
  const articlePath = params?.general_article as string

  // Return 404 if path is invalid
  if (!articlePath || !validPaths.includes(articlePath)) {
    return { notFound: true }
  }

  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent('investors', undefined, undefined, client) as Promise<Investors>,
    ])

    if (!content?.shareHolderCenter) {
      return { notFound: true }
    }

    return {
      props: {
        page: content.shareHolderCenter,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    return { notFound: true }
  }
}
