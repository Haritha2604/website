import HrLandscapeTemplate from 'components/HrLandscapeTemplate'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { HRLandscapeType, Navigation_V2 } from 'lib/types'
import { GetServerSideProps } from 'next'

interface PageProps {
  content: HRLandscapeType
  navigation: Navigation_V2
}
export default function Page(props: PageProps) {
  return <HrLandscapeTemplate {...props} />
}

export const getServerSideProps: GetServerSideProps<PageProps> = async () => {
  const client = getClient()
  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent('hrLandscape') as Promise<HRLandscapeType>,
    ])
    if (!content) return { notFound: true }
    return { props: { content, navigation } }
  } catch (e) {
    console.error('Error fetching HR Landscape page:', e)
    return { notFound: true }
  }
}
