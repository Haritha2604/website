'use client'

import { useMemo, useState } from 'react'

type CategoryScores = {
  performance?: number
  accessibility?: number
  bestPractices?: number
  seo?: number
  runAt?: string
}

type Entry = {
  url: string
  path: string
  slug: string
  slugKey: string
  domain: string
  latestRunAt?: string
  mobile?: CategoryScores
  desktop?: CategoryScores
}

type PerformanceDashboardProps = {
  entries: Entry[]
}

const formatScore = (value?: number) => (typeof value === 'number' ? value.toString() : '--')

const formatRunDate = (value?: string) => {
  if (!value) return 'Unknown'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

const PAGE_SIZE = 50

type SortKey = 'url' | 'mobile' | 'desktop'

type SortState = {
  key: SortKey
  direction: 'asc' | 'desc'
}

const getScoreValue = (value?: number) => (typeof value === 'number' ? value : -1)

const ScoreRing = ({ label, score }: { label: string; score?: number }) => {
  const radius = 28
  const stroke = 6
  const normalized = radius - stroke / 2
  const circumference = normalized * 2 * Math.PI
  const value = typeof score === 'number' && score >= 0 ? Math.min(score, 100) : null
  const offset = value === null ? circumference : circumference * (1 - value / 100)

  const color =
    value === null ? '#B8EBFF' : value < 45 ? '#E9580C' : value <= 80 ? '#EEA900' : '#1cbb21'

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="70" height="70" className="block">
        <circle cx="35" cy="35" r={normalized} fill="none" stroke="#F3FBFF" strokeWidth={stroke} />
        <circle
          cx="35"
          cy="35"
          r={normalized}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 35 35)"
        />
        <text x="35" y="40" textAnchor="middle" className="fill-dark_blue text-sm font-semibold">
          {value === null ? '--' : value}
        </text>
      </svg>
      <span className="text-xs font-semibold tracking-[0.18em] text-sap_grey">{label}</span>
    </div>
  )
}

const ScoreModal = ({ entry, onClose }: { entry: Entry | null; onClose: () => void }) => {
  if (!entry) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark_blue_3/80 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-additional_blue bg-white p-6 shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-dark_blue">{entry.url}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-additional_blue px-3 py-1 text-xs font-semibold text-dark_blue"
          >
            Close
          </button>
        </div>
        <div className="md:grid-cols-2 mt-6 grid gap-6">
          <div className="rounded-xl border border-additional_blue bg-background_light_blue p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sap_grey">
                Mobile
              </p>
              <span className="text-[10px] text-sap_grey">
                {formatRunDate(entry.mobile?.runAt)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              <ScoreRing label="Performance" score={entry.mobile?.performance} />
              <ScoreRing label="Accessibility" score={entry.mobile?.accessibility} />
              <ScoreRing label="Best Practices" score={entry.mobile?.bestPractices} />
              <ScoreRing label="SEO" score={entry.mobile?.seo} />
            </div>
          </div>
          <div className="rounded-xl border border-additional_blue bg-background_light_blue p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sap_grey">
                Desktop
              </p>
              <span className="text-[10px] text-sap_grey">
                {formatRunDate(entry.desktop?.runAt)}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              <ScoreRing label="Performance" score={entry.desktop?.performance} />
              <ScoreRing label="Accessibility" score={entry.desktop?.accessibility} />
              <ScoreRing label="Best Practices" score={entry.desktop?.bestPractices} />
              <ScoreRing label="SEO" score={entry.desktop?.seo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PerformanceDashboard({ entries }: PerformanceDashboardProps) {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState<SortState>({
    key: 'url',
    direction: 'asc',
  })
  const [selected, setSelected] = useState<Entry | null>(null)
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null)
  const [selectedDomain, setSelectedDomain] = useState('all')

  const sitemapOptions = useMemo(() => {
    const domains = Array.from(new Set(entries.map((entry) => entry.domain).filter(Boolean))).sort(
      (a, b) => a.localeCompare(b),
    )
    return ['all', ...domains]
  }, [entries])

  const averageByDomain = useMemo(() => {
    const aggregates = new Map<string, { total: number; count: number }>()
    for (const entry of entries) {
      if (!entry.domain) continue
      const aggregate = aggregates.get(entry.domain) || {
        total: 0,
        count: 0,
      }
      const mobile = entry.mobile?.performance
      const desktop = entry.desktop?.performance
      if (typeof mobile === 'number') {
        aggregate.total += mobile
        aggregate.count += 1
      }
      if (typeof desktop === 'number') {
        aggregate.total += desktop
        aggregate.count += 1
      }
      aggregates.set(entry.domain, aggregate)
    }
    return ['zalaris.com', 'zalaris.de', 'zalaris.pl'].map((domain) => {
      const aggregate = aggregates.get(domain)
      if (!aggregate || aggregate.count === 0) {
        return { domain, average: undefined }
      }
      return {
        domain,
        average: Math.round((aggregate.total / aggregate.count) * 10) / 10,
      }
    })
  }, [entries])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return entries.filter((entry) => {
      if (selectedDomain !== 'all' && entry.domain !== selectedDomain) {
        return false
      }
      const haystack = [entry.url, entry.path, entry.slug, entry.slugKey, entry.domain]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      if (!needle) return true
      return haystack.includes(needle)
    })
  }, [entries, query, selectedDomain])

  const sorted = useMemo(() => {
    const sortedEntries = [...filtered]
    sortedEntries.sort((a, b) => {
      const direction = sort.direction === 'asc' ? 1 : -1
      if (sort.key === 'url') {
        return a.url.localeCompare(b.url) * direction
      }
      if (sort.key === 'mobile') {
        return (
          (getScoreValue(a.mobile?.performance) - getScoreValue(b.mobile?.performance)) * direction
        )
      }
      if (sort.key === 'desktop') {
        return (
          (getScoreValue(a.desktop?.performance) - getScoreValue(b.desktop?.performance)) *
          direction
        )
      }
      return 0
    })
    return sortedEntries
  }, [filtered, sort])

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const pageSafe = Math.min(page, totalPages)
  const startIndex = (pageSafe - 1) * PAGE_SIZE
  const paged = sorted.slice(startIndex, startIndex + PAGE_SIZE)

  const handleSort = (key: SortKey) => {
    setPage(1)
    setSort((current) => {
      if (current.key === key) {
        return {
          key,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        }
      }
      return { key, direction: 'asc' }
    })
  }

  const sortLabel = (key: SortKey) => {
    if (sort.key !== key) return ''
    return sort.direction === 'asc' ? ' asc' : ' desc'
  }

  const SortIcon = ({ active, direction }: { active: boolean; direction: 'asc' | 'desc' }) => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={active ? 'text-dark_blue' : 'text-additional_blue'}
      aria-hidden="true"
    >
      {direction === 'asc' ? (
        <polyline points="6 15 12 9 18 15" />
      ) : (
        <polyline points="6 9 12 15 18 9" />
      )}
    </svg>
  )

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedUrl(url)
      window.setTimeout(() => {
        setCopiedUrl((current) => (current === url ? null : current))
      }, 1500)
    } catch {
      setCopiedUrl(null)
    }
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-additional_blue bg-white p-4 shadow-sm">
        <div className="flex flex-col justify-center gap-4 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sap_grey">
              Total average performance
            </p>
            <p className="text-sm text-grey_2">Based on all available mobile and desktop scores.</p>
          </div>
          <div className="flex justify-center gap-4">
            {averageByDomain.map((item) => (
              <div key={item.domain} className="flex justify-center">
                <ScoreRing label={item.domain} score={item.average} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="md:flex-row md:items-center md:justify-between flex flex-col gap-3 rounded-2xl border border-additional_blue bg-white p-4 shadow-sm">
        <label className="md:max-w-xl w-full">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sap_grey">
            Search
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by slug or URL"
            className="mt-2 w-full rounded-lg border border-additional_blue px-4 py-3 text-sm text-main_text shadow-inner focus:border-light_blue focus:outline-none"
          />
        </label>
        <label className="md:max-w-xs w-full">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sap_grey">
            Sitemap
          </span>
          <select
            value={selectedDomain}
            onChange={(event) => {
              setPage(1)
              setSelectedDomain(event.target.value)
            }}
            className="mt-2 w-full rounded-lg border border-additional_blue px-4 py-3 text-sm text-main_text shadow-inner focus:border-light_blue focus:outline-none"
          >
            {sitemapOptions.map((domain) => (
              <option key={domain} value={domain}>
                {domain === 'all' ? 'All sitemaps' : domain}
              </option>
            ))}
          </select>
        </label>
        <div className="text-xs text-sap_grey">
          {filtered.length} result
          {filtered.length === 1 ? '' : 's'}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-additional_blue bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-left text-sm text-main_text">
            <thead className="bg-additional_blue text-xs uppercase tracking-wide text-dark_blue">
              <tr>
                <th className="px-4 py-3 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('url')}
                    className="flex items-center gap-2"
                  >
                    URL{sortLabel('url')}
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('mobile')}
                    className="flex min-w-[120px] items-center gap-2 whitespace-nowrap"
                  >
                    <span>Mobile</span>
                    <span className="flex items-center gap-1">
                      <SortIcon
                        active={sort.key === 'mobile' && sort.direction === 'asc'}
                        direction="asc"
                      />
                      <SortIcon
                        active={sort.key === 'mobile' && sort.direction === 'desc'}
                        direction="desc"
                      />
                    </span>
                    <span className="text-xs text-sap_grey">{sortLabel('mobile')}</span>
                  </button>
                </th>
                <th className="px-4 py-3 font-semibold">
                  <button
                    type="button"
                    onClick={() => handleSort('desktop')}
                    className="flex min-w-[120px] items-center gap-2 whitespace-nowrap"
                  >
                    <span>Desktop</span>
                    <span className="flex items-center gap-1">
                      <SortIcon
                        active={sort.key === 'desktop' && sort.direction === 'asc'}
                        direction="asc"
                      />
                      <SortIcon
                        active={sort.key === 'desktop' && sort.direction === 'desc'}
                        direction="desc"
                      />
                    </span>
                    <span className="text-xs text-sap_grey">{sortLabel('desktop')}</span>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((entry) => {
                const mobileScore = formatScore(entry.mobile?.performance)
                const desktopScore = formatScore(entry.desktop?.performance)
                return (
                  <tr key={entry.url} className="border-t border-additional_blue">
                    <td className="px-4 py-3">
                      <div className="group flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => setSelected(entry)}
                          className="text-left"
                        >
                          <div className="text-xs text-sap_grey">{entry.domain}</div>
                          <div className="font-medium text-dark_blue underline-offset-4 hover:underline">
                            {entry.url}
                          </div>
                        </button>
                        <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
                          <button
                            type="button"
                            onClick={() => handleCopy(entry.url)}
                            title={copiedUrl === entry.url ? 'Copied' : 'Copy URL'}
                            className="rounded-full border border-additional_blue bg-white p-2 text-grey_2 shadow-sm hover:bg-background_light_blue hover:text-dark_blue"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                          </button>
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noreferrer"
                            title="Open in new tab"
                            className="rounded-full border border-additional_blue bg-white p-2 text-grey_2 shadow-sm hover:bg-background_light_blue hover:text-dark_blue"
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M14 3h7v7" />
                              <path d="M10 14L21 3" />
                              <path d="M21 14v7h-7" />
                              <path d="M3 10V3h7" />
                              <path d="M3 21h7" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelected(entry)}
                        className="font-semibold text-dark_blue underline-offset-4 hover:underline"
                      >
                        {mobileScore}
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelected(entry)}
                        className="font-semibold text-dark_blue underline-offset-4 hover:underline"
                      >
                        {desktopScore}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 ? (
          <div className="border-t border-additional_blue p-8 text-center text-sm text-sap_grey">
            No matches found. Try a slug like
            <span className="font-semibold"> consulting</span> or a full URL.
          </div>
        ) : null}

        <div className="md:flex-row flex flex-col items-center justify-between gap-3 border-t border-additional_blue px-4 py-3 text-xs text-grey_2">
          <div>
            Showing {startIndex + 1}-{Math.min(startIndex + PAGE_SIZE, sorted.length)} of{' '}
            {sorted.length}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage(1)}
              disabled={pageSafe === 1}
              className="rounded-full border border-additional_blue px-3 py-1 text-dark_blue disabled:opacity-40"
            >
              First
            </button>
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={pageSafe === 1}
              className="rounded-full border border-additional_blue px-3 py-1 text-dark_blue disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              Page {pageSafe} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={pageSafe === totalPages}
              className="rounded-full border border-additional_blue px-3 py-1 text-dark_blue disabled:opacity-40"
            >
              Next
            </button>
            <button
              type="button"
              onClick={() => setPage(totalPages)}
              disabled={pageSafe === totalPages}
              className="rounded-full border border-additional_blue px-3 py-1 text-dark_blue disabled:opacity-40"
            >
              Last
            </button>
          </div>
        </div>
      </div>
      <ScoreModal entry={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
