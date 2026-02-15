import { GlossaryTemplate } from 'components/Glossary'
import { getGlossaryByLetter } from 'lib/glossary.client'
import { getGlossaryTermByLetterAndSlug } from 'lib/glossary.client'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenus } from 'lib/sanity.client'
import type { Glossary, Navigation_V2 } from 'lib/types'
import type { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

type Props = {
  navigation: Navigation_V2
  draftMode: boolean
  token: string
  term: Glossary
  relatedLetterItems: Glossary[]
}

export default function GlossaryTermPage(props: Props) {
  const { navigation, term, relatedLetterItems } = props
  const related = (relatedLetterItems || []).filter((it) => it.slug !== term.slug)
  return <GlossaryTemplate navigation={navigation} term={term} related={related} />
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const { params = {}, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  const letter = String(params.letter || '').toLowerCase()
  const slug = String(params.slug || '')

  try {
    const [navigation, term, list] = await Promise.all([
      getMenus(client, locale),
      // pass locale only if your data is localized via coalesce(__i18n_lang, language)
      getGlossaryTermByLetterAndSlug(client, letter, slug /* , locale */),
      getGlossaryByLetter(client, letter /* , locale */),
    ])

    if (!term) return { notFound: true }

    return {
      props: {
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
        term,
        relatedLetterItems: list.items || [],
      },
    }
  } catch (e) {
    console.error('Glossary term error:', e)
    return { notFound: true }
  }
}
