import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { legalnoticeType, Navigation_V2 } from 'lib/types'
import { GetServerSideProps } from 'next'
import LegalNoticepage from '@/components/LegalNoticepage'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

import { SharedPageProps } from './_app'

interface LegalNoticeProps extends SharedPageProps {
  content: legalnoticeType
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function LegalNoticePage(props: LegalNoticeProps) {
  return <LegalNoticepage {...props} />
}

export const getServerSideProps: GetServerSideProps<LegalNoticeProps, Query> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('legalnotice', undefined, locale, client) as Promise<legalnoticeType>,
    ])

    if (!content) {
      return {
        notFound: true,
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
    console.error('Error fetching Page:', error)
    return {
      notFound: true,
    }
  }
}
