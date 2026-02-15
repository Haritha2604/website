import {
  allGlossaryTerms,
  glossaryByLetter,
  glossaryByLetterAndSlug,
  glossaryBySlug,
  glossaryLandingPage,
  glossaryLetterPage,
} from './sanity.queries'
import type {
  Glossary,
  GlossaryLandingCMS,
  GlossaryLandingPageData,
  GlossaryLetterCMS,
  GlossaryListPageData,
} from './types'

/**
 * Build a locale clause for GROQ. If you're using the Sanity i18n plugin,
 * switch to: __i18n_lang == $locale
 */
function buildLocaleClause(locale?: string) {
  return locale ? '&& locale == $locale' : ''
}

export async function getGlossaryLanding(client: any, locale?: string) {
  const LOCALE_CLAUSE = buildLocaleClause(locale)
  const params = locale ? { locale } : {}

  const items: Glossary[] = await client.fetch(allGlossaryTerms(LOCALE_CLAUSE), params)
  const landing: GlossaryLandingCMS | null = await client.fetch(
    glossaryLandingPage(LOCALE_CLAUSE),
    params,
  )

  const lettersAZ = 'abcdefghijklmnopqrstuvwxyz'.split('')
  const digits09 = '0123456789'.split('')
  const ordered = [...lettersAZ, ...digits09]

  const letters = ordered.map((key) => ({
    key,
    count: items.filter((i) => i.letterGroup === key).length,
  }))

  const featured = items[0] || null

  // ✅ include items so the landing component can group them
  return { letters, featured, landing, items }
}

export async function getGlossaryByLetter(
  client: any,
  letter: string,
  locale?: string,
): Promise<GlossaryListPageData> {
  const LOCALE_CLAUSE = buildLocaleClause(locale)
  const params = locale ? { letter, locale } : { letter }

  const items: Glossary[] = await client.fetch(glossaryByLetter(LOCALE_CLAUSE), params)
  const letterPage: GlossaryLetterCMS | null = await client.fetch(
    glossaryLetterPage(LOCALE_CLAUSE),
    params,
  )

  return { letter, items, letterPage }
}

export async function getGlossaryTerm(
  client: any,
  slug: string,
  locale?: string,
): Promise<Glossary | null> {
  const LOCALE_CLAUSE = buildLocaleClause(locale)
  const query = glossaryBySlug(LOCALE_CLAUSE)
  const params = locale ? { slug, locale } : { slug }

  const item: Glossary | null = await client.fetch(query, params)
  return item
}

export async function getGlossaryTermByLetterAndSlug(
  client: any,
  letter: string,
  slug: string,
  locale?: string,
): Promise<Glossary | null> {
  const LOCALE_CLAUSE = buildLocaleClause(locale)
  const query = glossaryByLetterAndSlug(LOCALE_CLAUSE)
  const params = locale ? { letter, slug, locale } : { letter, slug }
  const item: Glossary | null = await client.fetch(query, params)
  return item
}
