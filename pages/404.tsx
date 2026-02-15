import Button from 'components/Button'
import Layout from 'components/Layout'
import { getClient, getMenus } from 'lib/sanity.client'
import type { Navigation_V2 } from 'lib/types'
import { useEffect, useState } from 'react'
import { useI18n } from '@/utils/i18n'

import { Container } from '../components'

const copyText = {
  en: {
    title: "404 - You've reached uncharted territory",
    body: [
      "We appreciate your curiosity, but this page doesn't exist.",
      'While this corner of the site is a bit empty, the rest is full of smart solutions for HR and payroll.',
      'Let us help you get back on track!',
    ],
    loading: 'Loading...',
  },
  de: {
    title: '404 - Seite nicht gefunden',
    body: [
      'Diese Seite gibt es leider nicht.',
      'Hier ist nichts zu finden, aber der Rest der Seite bietet smarte Loesungen fuer HR und Payroll.',
      'Wir bringen Sie gerne zurueck auf den richtigen Weg.',
    ],
    loading: 'Wird geladen...',
  },
  pl: {
    title: '404 - Nie znaleziono strony',
    body: [
      'Ta strona nie istnieje.',
      'Ten fragment jest pusty, ale reszta serwisu oferuje rozwiazania dla HR i payroll.',
      'Pomozemy Ci wrocic na wlasciwa sciezke.',
    ],
    loading: 'Ladowanie...',
  },
} as const

export default function NotFoundPage() {
  const [navigation, setNavigation] = useState<Navigation_V2 | null>(null)
  const [loading, setLoading] = useState(true)
  const { t, locale } = useI18n()
  const copy = copyText[locale] || copyText.en

  useEffect(() => {
    const fetchNavigation = async () => {
      try {
        const client = getClient()
        // Use locale from useI18n hook which detects from domain
        const navData = await getMenus(client, locale)
        setNavigation(navData)
      } catch (error) {
        console.error('Error fetching navigation:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNavigation()
  }, [locale])

  if (loading || !navigation) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="mb-8 text-4xl font-bold text-gray-800">{copy.title}</h1>
          <p className="text-gray-600">{copy.loading}</p>
        </div>
      </div>
    )
  }

  return (
    <Layout preview={false} loading={false} navigation={navigation}>
      <Container>
        <div className="">
          {/* Main Heading */}
          <h1 className="title mb-8">{copy.title}</h1>

          {/* Body Text */}
          <div className="mb-12 max-w-[800px] space-y-10">
            {copy.body.map((line) => (
              <p key={line} className="title_small_regular_investor">
                {line}
              </p>
            ))}
          </div>

          {/* Call to Action Button */}
          <Button text={t('return_to_homepage')} link="/" variant="primary" />
        </div>
      </Container>
    </Layout>
  )
}
