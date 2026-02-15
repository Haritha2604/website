import ZoominfoUnsubscribeTemplate from 'components/ZoominfoUnsubscribeTemplate'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Navigation_V2, zoomInfoUnSubscribeType } from 'lib/types'
import { GetServerSideProps } from 'next'

interface zoomInfoUnSubscribeProps {
  content: zoomInfoUnSubscribeType
  navigation: Navigation_V2
}

export default function zoomInfoUnSubscribePage(props: zoomInfoUnSubscribeProps) {
  return <ZoominfoUnsubscribeTemplate {...props} />
}

export const getServerSideProps: GetServerSideProps<zoomInfoUnSubscribeProps> = async () => {
  const client = getClient()

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent('zoomInfoUnSubscribe') as Promise<zoomInfoUnSubscribeType>,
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
      },
    }
  } catch (error) {
    console.error('Error fetching page:', error)
    return {
      notFound: true,
    }
  }
}
