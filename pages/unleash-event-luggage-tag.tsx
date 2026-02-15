import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { luggageTagType, Navigation_V2 } from 'lib/types'
import { GetServerSideProps } from 'next'
import LuggageTagpageComponent from '@/components/LuggageTagpage'

interface luggageprops {
  content: luggageTagType
  navigation: Navigation_V2
}

export default function LuggageTagpage(props: luggageprops) {
  return <LuggageTagpageComponent {...props} />
}

export const getServerSideProps: GetServerSideProps<luggageprops> = async () => {
  const client = getClient()

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent('luggageTag') as Promise<luggageTagType>,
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
    console.error('Error fetching Page:', error)
    return {
      notFound: true,
    }
  }
}
