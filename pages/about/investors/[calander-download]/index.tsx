import CalendarDownloadTemplate from 'components/Calendar&downloadTemplate/CalendarDownloadTemplate'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { ReportPresentationTemplateProps, ReportPresentationType } from 'lib/types'
import type { GetServerSideProps } from 'next'

interface Query {
  [key: string]: string
}

export default function ShareHolderCenter(props: ReportPresentationTemplateProps) {
  const { navigation, draftMode, page } = props

  return <CalendarDownloadTemplate navigation={navigation} draftMode={draftMode} page={page} />
}

export const getServerSideProps: GetServerSideProps<ReportPresentationTemplateProps> = async (
  ctx,
) => {
  const { preview = false, params } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const slug = params?.['calander-download'] as string

  const validSlugs = ['financial-calendar', 'download-files']

  if (!slug || !validSlugs.includes(slug)) {
    return {
      notFound: true,
    }
  }

  try {
    const [navigation, content] = await Promise.all([
      getMenus(client),
      getContent(
        'reportPresentation',
        undefined,
        undefined,
        client,
      ) as Promise<ReportPresentationType>,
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
    console.error('Error fetching data:', error)

    return {
      notFound: true,
    }
  }
}
