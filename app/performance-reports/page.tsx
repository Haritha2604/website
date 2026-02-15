import fs from 'fs'
import path from 'path'

import PerformanceDashboard from './performance-dashboard'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Performance Reports',
  robots: {
    index: false,
    follow: false,
  },
}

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

type SummaryFile = {
  lastUpdated?: string
  entries: Entry[]
}

const SUMMARY_PATH = path.join(process.cwd(), 'public', 'performance-reports.json')

const loadPerformanceResults = () => {
  if (!fs.existsSync(SUMMARY_PATH)) {
    return { entries: [], lastUpdated: undefined }
  }

  try {
    const data = JSON.parse(fs.readFileSync(SUMMARY_PATH, 'utf-8')) as SummaryFile
    return {
      entries: Array.isArray(data.entries) ? data.entries : [],
      lastUpdated: data.lastUpdated,
    }
  } catch {
    return { entries: [], lastUpdated: undefined }
  }
}

export default function PerformanceReportsPage() {
  const { entries, lastUpdated } = loadPerformanceResults()

  return (
    <div className="min-h-screen bg-background_light_blue px-6 py-12">
      <div className="mx-auto w-full max-w-6xl space-y-8">
        <header className="flex justify-between gap-6 rounded-3xl border border-additional_blue bg-white px-6 py-6 shadow-sm">
          <img src="/logo/logo_main.svg" alt="Zalaris" className="h-10 w-auto self-start" />
          <div className="space-y-3 text-end">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sap_grey">
              Marketing Asset
            </p>
            <h1 className="md:text-4xl text-3xl font-semibold text-dark_blue">
              Page Performance Reports
            </h1>

            {lastUpdated ? (
              <p className="text-xs text-sap_grey">
                Latest run: {new Date(lastUpdated).toLocaleString()}
              </p>
            ) : null}
          </div>
        </header>

        <PerformanceDashboard entries={entries} />
      </div>
    </div>
  )
}
