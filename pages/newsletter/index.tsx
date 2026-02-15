import IR_Contact from 'components/IR_Contact'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { IR_ContactPage, IR_ContactTypes } from 'lib/types'
import type { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface Query {
  [key: string]: string
}

export default function IR_ContactPage(props: IR_ContactPage) {
  const { navigation, draftMode, content } = props

  return <IR_Contact draftMode={draftMode} navigation={navigation} content={content} />
}

export const getServerSideProps: GetServerSideProps<IR_ContactPage> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent('newsletter', undefined, locale, client) as Promise<IR_ContactTypes>,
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
    }
  } catch (error) {
    console.error('Error fetching IR contact data:', error)

    return {
      notFound: true,
    }
  }
}
