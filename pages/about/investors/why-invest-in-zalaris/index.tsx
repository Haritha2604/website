import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { SharedTemplateProps, WhyInvestInZalarisType } from 'lib/types'
import type { GetServerSideProps } from 'next'
import WhyInvestInZalarisTemplate from '@/components/WhyInvestInZalarisTemplate'

interface Query {
  [key: string]: string
}

export interface WhyInvestInZalarisProps extends SharedTemplateProps {
  page: WhyInvestInZalarisType
}

export default function CommonTemplate(props: WhyInvestInZalarisProps) {
  const { navigation, draftMode, page } = props
  return <WhyInvestInZalarisTemplate navigation={navigation} page={page} draftMode={draftMode} />
}

export const getServerSideProps: GetServerSideProps<WhyInvestInZalarisProps> = async (ctx) => {
  const { preview = false, params = {}, query = {} } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'whyInvestInZalaris',
        undefined,
        undefined,
        client,
      ) as Promise<WhyInvestInZalarisType>,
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
    console.error('Error fetching corporate governance data:', error)

    return {
      notFound: true,
    }
  }
}
