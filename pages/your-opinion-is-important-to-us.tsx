import Youropinionpage from 'components/Youropinionpage'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Navigation_V2, YourOpinonMattersType } from 'lib/types'
import { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface YouropinonIsImportantToUsProps {
  content: YourOpinonMattersType
  navigation: Navigation_V2
}

export default function YourOpinionPage(props: YouropinonIsImportantToUsProps) {
  return <Youropinionpage {...props} />
}

export const getServerSideProps: GetServerSideProps<YouropinonIsImportantToUsProps> = async (
  ctx,
) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'youropinionisimportant',
        undefined,
        locale,
        client,
      ) as Promise<YourOpinonMattersType>,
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
    console.error('Error fetching:', error)
    return {
      notFound: true,
    }
  }
}
