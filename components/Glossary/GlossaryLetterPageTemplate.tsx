import { Container, Layout } from 'components'
import { Glossary, GlossaryListPageData, Navigation_V2 } from 'lib/types'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'
import Wysiwyg from '../Wysiwyg'

type Props = {
  navigation: Navigation_V2
  data: GlossaryListPageData
}

export default function GlossaryLetterPageTemplate({ navigation, data }: Props) {
  const { t } = useI18n()
  const { letter, items, letterPage } = data
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return (items || [])
      .sort((a, b) => a.word.localeCompare(b.word))
      .filter((it) => it.word?.toLowerCase().includes(q))
  }, [items, query])

  const pageTitle = letterPage?.title || `${'Glossary letter'}: ${letter.toUpperCase()}`

  return (
    <>
      <Seo seo={letterPage?.seo} />
      <Layout preview={false} loading={false} navigation={navigation}>
        {/* HERO */}
        <div className="bg-gradient-to-b from-background_light_blue/60 via-white to-white">
          <Container>
            <div className="py-[20px] text-center">
              <h1 className="title mb-[8px] text-dark_blue">{pageTitle}</h1>
              {letterPage?.intro ? (
                <div className="main_text_big_regular mx-auto max-w-[820px] text-dark_blue_3/80">
                  <Wysiwyg content={letterPage.intro as any} />
                </div>
              ) : null}
            </div>
          </Container>
        </div>

        {/* SEARCH */}
        {/* <Container>
          <div className="flex justify-end mt-[-24px]">
            <div className="relative w-full max-w-[360px] rounded-[12px] bg-white shadow-[0_2px_20px_rgba(0,0,0,0.08)] px-[16px] py-[10px]">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={'Search…'}
                className="w-full h-[40px] rounded-[10px] border border-[#b8ebff] pl-[12px] pr-[40px] outline-none focus:ring-2 focus:ring-additional_blue"
              />
              <svg
                className="absolute right-[28px] top-1/2 -translate-y-1/2 opacity-60"
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
              >
                <path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </Container> */}

        {/* LIST */}
        <Container>
          <ul className="mt-[24px] grid grid-cols-1 gap-[24px] desktop:grid-cols-2">
            {filtered.map((item) => (
              <li key={item._id} className="rounded-[10px] bg-white p-[20px] shadow">
                <Link
                  className="title_small_semibold underline underline-offset-2 hover:underline"
                  href={`/glossary/${item.letterGroup}/${item.slug}`}
                >
                  {item.word}
                </Link>
                {Array.isArray(item.description) && (
                  <p className="mt-[12px] opacity-80">
                    {item.description?.[0]?.children?.[0]?.text || ''}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </Layout>
    </>
  )
}
