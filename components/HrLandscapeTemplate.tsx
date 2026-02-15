import { Container, Layout, Wysiwyg } from 'components'
import type { HRLandscapeType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import { useState } from 'react'

import HrLandscapeWizard, { HrAnswers } from './forms/HrLandscapeWizard'
import Seo from './Seo'

interface HRLandscapeProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: HRLandscapeType
}

export default function HrLandscapeTemplate(props: HRLandscapeProps) {
  const { preview, navigation, loading, content } = props
  const { title, subtitle, description, image, alt } = content || {}
  // const router = useRouter()

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false) // NEW

  const customQuestionMap: Record<string, string> = {
    // Section 1: Ausgangslage HR-System/e
    baseSystem:
      'Welches System dient Ihnen derzeit als Basis für Ihre Personaladministration, Zeiterfassung und Abrechnung?',
    baseSystemOther: 'Anderes System ',
    operation: 'Wo erfolgt der Betrieb des Systems?',

    // Section 2: IST-Situation
    activeEmployees: '# der Aktiven Mitarbeiter im HCM-System',
    timeEvalUsers: '# der Mitarbeiter, die Time Evaluation (RPTIME) nutzen',
    payrollUsers: '# der Mitarbeiter & Rentner, die Payroll (RPCALC) nutzen',
    externalManaged: '# der Externen, die im HCM-System verwaltet werden',
    pensionPayouts: '# der Personen für die Pension Fund / bAV aktiv ausgezahlt',

    coreHcmSystem: 'Führendes Core HCM-System',
    coreHcmOther: 'Anderes Core HCM-System ',
    release: 'Aktuelles release des HCM-Systems',
    database: 'Datenbank des HCM-Systems',

    opsIntegratedErp: 'Integriert ins ERP',
    opsSeparateInfra: 'Separate Infrastruktur',
    opsOnPrem: 'Eigenes Rechenzentrum',
    opsHosted: 'Externes Hosting',

    features: 'Weitere Funktionalitäten',
    selfServices: 'Self-Services',
    notes: 'Bemerkungen',

    s4Readiness: 'S/4HANA Readiness Check gemacht?',
    s4Date: 'S/4HANA Readiness Check Datum',
    sfReadiness: 'SuccessFactors Readiness Check gemacht?',
    sfDate: 'SuccessFactors Readiness Check Datum',

    // Section 3: SOLL-Situation (Licenses)
    licenses: 'Lizenzen',

    // Section 4: Transformationsszenario & Zielbild
    scenarios: 'Transformationsszenario & Zielbild',

    // Contact (from wizard step 5)
    name: 'Name',
    email: 'E-Mail',
    phone: 'Telefon',
  }

  // Helper to transform answers
  function mapAnswersToQuestions(answers: HrAnswers) {
    const result: Record<string, any> = {}
    Object.entries(answers).forEach(([key, value]) => {
      if (customQuestionMap[key]) {
        result[customQuestionMap[key]] = value
      }
    })
    return result
  }

  // Final submit handler: sends everything to Zapier and redirects to thank-you
  const handleComplete = async (payloadFromWizard: any) => {
    if (submitting) return
    setSubmitting(true)

    const ref =
      (typeof crypto !== 'undefined' && (crypto as any).randomUUID?.()) ||
      `ref_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    try {
      // Split contact from the rest (answers are already flattened)
      const { contact, ...answersFlat } = payloadFromWizard || {}

      const res = await fetch('/api/zapier/forward', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'hr-landscape-wizard',
          referenceId: ref,
          // send flattened answers as-is
          answers: answersFlat,
          // keep a separate contact object
          contact,
          // optional: keep a copy under a single field for Zapier convenience
          answersFlat,
          sourceUrl: typeof location !== 'undefined' ? location.href : '',
        }),
      })

      if (!res.ok) throw new Error(`Forward failed with ${res.status}`)
      // Success: show the in-wizard thank-you screen
      setSubmitted(true)
      // No redirect: router.push(...) remains commented out
    } catch (e) {
      console.error('Error forwarding to Zapier:', e)
      // You could show an inline error state here if desired
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Seo seo={content?.seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h5>Loading…</h5>
          ) : (
            <div className="w-full">
              {/* Centered header */}
              <div className="mx-auto mb-8 max-w-5xl text-center">
                {title && (
                  <h1 className="mb-3 text-4xl font-bold tracking-tight text-[#1b1b1b]">{title}</h1>
                )}
                {subtitle && (
                  <p className="mb-5 text-lg font-medium text-[#4a4a4a] laptop:text-xl">
                    {subtitle}
                  </p>
                )}
                {description && (
                  <div className="prose mx-auto max-w-none text-[#575756]">
                    <Wysiwyg content={description as any} />
                  </div>
                )}
              </div>

              {/* Two-column layout: 40% media / 60% form */}
              <div className="flex items-start gap-6 laptop:grid-cols-12">
                {/* Left column (40%) */}
                <div className="w-[40%] overflow-hidden rounded-2xl border border-gray-100 bg-background_light_blue shadow-sm">
                  {image ? (
                    <Image
                      src={image}
                      alt={alt || 'HR Landscape'}
                      width={1000}
                      height={1200}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] items-center justify-center text-gray-400">
                      Add an image in Sanity
                    </div>
                  )}
                </div>

                {/* Right column (60%) with custom smooth scroll */}
                <div className="w-[60%]">
                  <div className="rounded-2xl border border-gray-200 bg-background_light_blue shadow-sm">
                    <div className="custom-scrollbar max-h-[70vh] overflow-y-auto scroll-smooth p-6 laptop:p-8">
                      <HrLandscapeWizard
                        onComplete={handleComplete}
                        submitting={submitting} // NEW
                        submitted={submitted} // NEW
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* {submitting && (
                                <div className="mt-6 text-center text-sm text-gray-500">
                                    Submitting…
                                </div>
                            )} */}
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
