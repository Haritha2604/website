import CommonTemplateTemplate from 'components/CommonTemplate/CommonTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { CommonTemplateProps, ICorporateGovernance } from 'lib/types'
import type { GetServerSideProps } from 'next'

interface Query {
  [key: string]: string
}

export default function CommonTemplate(props: CommonTemplateProps) {
  const { navigation, draftMode, page } = props
  return <CommonTemplateTemplate navigation={navigation} page={page} draftMode={draftMode} />
}

export const getServerSideProps: GetServerSideProps<CommonTemplateProps> = async (ctx) => {
  const { preview = false, params = {}, query = {} } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'corporateGovernance',
        undefined,
        undefined,
        client,
      ) as Promise<ICorporateGovernance>,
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
