import { Container, Layout } from 'components'
import { Glossary, GlossaryLandingPageData, Navigation_V2 } from 'lib/types'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'
import Wysiwyg from '../Wysiwyg'

type Props = {
  navigation: Navigation_V2
  data: GlossaryLandingPageData & { items?: Glossary[] }
}

const allLetters = 'abcdefghijklmnopqrstuvwxyz'.split('')
const allDigits = '0123456789'.split('')

export default function GlossaryLandingPageTemplate({ navigation, data }: Props) {
  const { t } = useI18n()
  const { letters, landing } = data

  const [activeLetter, setActiveLetter] = useState<'all' | string>('all')
  const [query, setQuery] = useState('')

  // ✅ Memoize items so it's a stable reference for downstream useMemo deps
  const allItems = useMemo<Glossary[]>(
    () => (Array.isArray(data.items) ? data.items : []),
    [data.items],
  )

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    let base = allItems
    if (activeLetter !== 'all') {
      base = base.filter((it) => it.letterGroup?.toLowerCase() === activeLetter)
    }
    if (!q) return base
    return base.filter((it) => it.word?.toLowerCase().includes(q))
  }, [allItems, activeLetter, query])

  const grouped = useMemo(() => {
    const order = [...allLetters, ...allDigits]
    const map = new Map<string, Glossary[]>()
    order.forEach((l) => map.set(l, []))
    filteredItems.forEach((it) => {
      const key = (it.letterGroup || '').toLowerCase()
      if (map.has(key)) map.get(key)!.push(it)
    })
    return Array.from(map.entries())
      .filter(([, arr]) => arr.length > 0)
      .map(([letter, arr]) => ({
        letter,
        items: arr.sort((a, b) => a.word.localeCompare(b.word)),
      }))
  }, [filteredItems])

  return (
    <>
      <Seo seo={landing?.seo} />
      <Layout preview={false} loading={false} navigation={navigation}>
        {/* HERO */}
        <div className="bg-gradient-to-b from-background_light_blue/60 via-white to-white">
          <Container>
            <div className="py-[60px] text-center desktop:py-[100px]">
              <h1 className="title mb-[8px] text-dark_blue">{landing?.title || 'Glossary'}</h1>
              {landing?.intro ? (
                <div className="main_text_big_regular mx-auto max-w-[820px] text-dark_blue_3/80">
                  <Wysiwyg content={landing.intro as any} />
                </div>
              ) : null}
            </div>
          </Container>
        </div>

        {/* LETTER BAR + SEARCH */}
        <Container>
          <div className="-mt-[24px] rounded-[12px] bg-white px-[16px] py-[10px] shadow-[0_2px_20px_rgba(0,0,0,0.08)] desktop:px-[24px] desktop:py-[12px]">
            <div className="flex flex-wrap items-center gap-[10px]">
              <button
                onClick={() => setActiveLetter('all')}
                className={[
                  'button_medium rounded-[100px] border px-[12px] py-[6px] text-center',
                  activeLetter === 'all'
                    ? 'border-dark_blue bg-dark_blue text-white'
                    : 'border-[#b8ebff] text-dark_blue hover:bg-additional_blue/40',
                ].join(' ')}
              >
                {'All'}
              </button>

              {allLetters.map((k) => (
                <button
                  key={k}
                  onClick={() => setActiveLetter(k)}
                  className={[
                    'button_medium rounded-[100px] border px-[12px] py-[6px] text-center',
                    activeLetter === k
                      ? 'border-dark_blue bg-dark_blue text-white'
                      : 'border-[#b8ebff] text-dark_blue hover:bg-additional_blue/40',
                  ].join(' ')}
                  aria-label={`Filter ${k.toUpperCase()}`}
                >
                  {k.toUpperCase()}
                </button>
              ))}

              {allDigits.map((k) => (
                <button
                  key={k}
                  onClick={() => setActiveLetter(k)}
                  className={[
                    'button_medium rounded-[100px] border px-[12px] py-[6px] text-center',
                    activeLetter === k
                      ? 'border-dark_blue bg-dark_blue text-white'
                      : 'border-[#b8ebff] text-dark_blue hover:bg-additional_blue/40',
                  ].join(' ')}
                  aria-label={`Filter ${k}`}
                >
                  {k}
                </button>
              ))}

              <div className="relative ml-auto w-full max-w-[360px]">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={'Search…'}
                  className="h-[40px] w-full rounded-[10px] border border-[#b8ebff] pl-[12px] pr-[40px] outline-none focus:ring-2 focus:ring-additional_blue"
                />
                <svg
                  className="absolute right-[12px] top-1/2 -translate-y-1/2 opacity-60"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Container>

        {/* GROUPED LIST */}
        <Container>
          {!allItems.length ? (
            <div className="mt-[32px] grid grid-cols-6 gap-3 tab:grid-cols-8 desktop:grid-cols-12">
              {(letters || []).map(({ key, count }) => (
                <Link
                  key={key}
                  href={`/glossary/${key}`}
                  className="button_medium rounded-[8px] border border-[#b8ebff] px-[12px] py-[8px] text-center text-dark_blue"
                >
                  <span className="block">{key.toUpperCase()}</span>
                  <span className="text-xs opacity-70">{count}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="2xl:grid-cols-4 mt-[32px] grid grid-cols-1 gap-x-[60px] gap-y-[40px] tab:grid-cols-2 desktop:grid-cols-3">
              {grouped.map(({ letter, items }) => (
                <div key={letter}>
                  <div className="button_semibold mb-[10px] text-dark_blue">
                    {letter.toUpperCase()}
                  </div>
                  <ul className="space-y-[6px]">
                    {items.map((it) => (
                      <li key={it._id}>
                        <Link
                          className="underline-offset-2 hover:underline"
                          href={`/glossary/${it.letterGroup}/${it.slug}`}
                        >
                          {it.word}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
