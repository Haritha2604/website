import { GlossaryLandingPageTemplate } from 'components/Glossary'
import { getGlossaryLanding } from 'lib/glossary.client' // ← updated
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenus } from 'lib/sanity.client'
import type { Navigation_V2 } from 'lib/types'
import type { GetStaticProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

type Props = {
  navigation: Navigation_V2
  draftMode: boolean
  token: string
  data: any
}

export default function GlossaryLanding(props: Props) {
  const { navigation, data } = props
  return <GlossaryLandingPageTemplate navigation={navigation} data={data} />
}

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)

  try {
    const [navigation, data] = await Promise.all([
      getMenus(client, locale),
      getGlossaryLanding(client),
    ])

    return {
      props: {
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
        data,
      },
      revalidate: DEFAULT_REVALIDATE,
    }
  } catch (e) {
    console.error('Glossary landing error:', e)
    return { notFound: true }
  }
}
