import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { EUPayTransparencySurveyType, Navigation_V2 } from 'lib/types'
import { GetServerSideProps } from 'next'
import EUPayTransparencyTemplate from '@/components/EUPayTransparencyTemplate'

interface PageProps {
  content: EUPayTransparencySurveyType
  navigation: Navigation_V2
}

export default function Page(props: PageProps) {
  return <EUPayTransparencyTemplate {...props} />
}

export const getServerSideProps: GetServerSideProps<PageProps> = async () => {
  const client = getClient()
  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent('euPayTransparencySurvey') as Promise<EUPayTransparencySurveyType>,
    ])
    if (!content) return { notFound: true }
    return { props: { content, navigation } }
  } catch (e) {
    console.error('Error fetching HR Landscape page:', e)
    return { notFound: true }
  }
}
