import ThankYouFeedTemplateProps from 'components/ThankYouForFeedback'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Navigation_V2, ThankYouforfeedbackType } from 'lib/types'
import { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface ThankYoufeedbackPageProps {
  content: ThankYouforfeedbackType
  navigation: Navigation_V2
}

export default function ThankYouPage(props: ThankYoufeedbackPageProps) {
  return <ThankYouFeedTemplateProps {...props} />
}

export const getServerSideProps: GetServerSideProps<ThankYoufeedbackPageProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const locale = getLocaleFromContext(ctx)
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getContent(
        'thankYouforfeedback',
        undefined,
        locale,
        client,
      ) as Promise<ThankYouforfeedbackType>,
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
    console.error('Error fetching Thank You for Feedback Page:', error)
    return {
      notFound: true,
    }
  }
}
