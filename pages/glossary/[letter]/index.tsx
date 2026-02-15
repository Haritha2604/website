import { GlossaryLetterPageTemplate } from 'components/Glossary'
import { getGlossaryByLetter } from 'lib/glossary.client' // ← updated
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenus } from 'lib/sanity.client'
import type { Navigation_V2 } from 'lib/types'
import type { GetStaticPaths, GetStaticProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

type Props = {
  navigation: Navigation_V2
  draftMode: boolean
  token: string
  data: any
}

export default function GlossaryLetterPage(props: Props) {
  const { navigation, data } = props
  return <GlossaryLetterPageTemplate navigation={navigation} data={data} />
}

// update getStaticPaths letters list:
export const getStaticPaths: GetStaticPaths = async () => {
  const lettersAZ = 'abcdefghijklmnopqrstuvwxyz'.split('')
  const digits09 = '0123456789'.split('')

  const letters = [...lettersAZ, ...digits09]
  return {
    paths: letters.map((l) => ({ params: { letter: l } })),
    fallback: 'blocking',
  }
}

export const getStaticProps: GetStaticProps<Props> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  const letter = params.letter as string

  try {
    const [navigation, data] = await Promise.all([
      getMenus(client, locale),
      getGlossaryByLetter(client, letter),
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
    console.error('Glossary letter error:', e)
    return { notFound: true }
  }
}
