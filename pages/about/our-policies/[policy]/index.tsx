import GeneralArticleTemplate from 'components/GeneralArticleTemplate/GeneralArticleTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { PoliciesProps, PoliciesType } from 'lib/types'
import type { GetServerSideProps } from 'next'
import { usePathname } from 'next/navigation'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

export default function Policies(props: PoliciesProps) {
  const { navigation, draftMode, page } = props
  const {
    privacyPolicy,
    informationSecurityPolicy,
    qualityPolicy,
    codeOfConduct,
    theNorwegianTransparencyAct,
    sidebarMenu,
  } = page

  const pathname = usePathname()

  let pageContent = null
  if (pathname?.includes('/privacy-policy')) {
    pageContent = privacyPolicy
  } else if (pathname?.includes('/information-security-policy')) {
    pageContent = informationSecurityPolicy
  } else if (pathname?.includes('/quality-policy')) {
    pageContent = qualityPolicy
  } else if (pathname?.includes('/code-of-conduct')) {
    pageContent = codeOfConduct
  } else if (pathname?.includes('/the-norwegian-transparency-act')) {
    pageContent = theNorwegianTransparencyAct
  } else return null

  return (
    <GeneralArticleTemplate
      navigation={navigation}
      draftMode={draftMode}
      leftColumn={pageContent?.leftColumn}
      rightColumn={pageContent?.rightColumn}
      sidebarMenus={sidebarMenu}
      seo={pageContent.seo}
    />
  )
}

export const getServerSideProps: GetServerSideProps<PoliciesProps> = async (ctx) => {
  const { params, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('policies', undefined, locale, client) as Promise<PoliciesType>,
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        page: content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching policies data:', error)

    return {
      notFound: true,
    }
  }
}
