import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'

import blockedDomainsJson from './blocked-domains.json'

const BLOCKED_SET: ReadonlySet<string> = new Set(
  (blockedDomainsJson as string[]).map((d) => d.toLowerCase()),
)

function isBlockedDomain(domain: string | undefined) {
  if (!domain) return false
  domain = domain.toLowerCase()
  if (BLOCKED_SET.has(domain)) return true
  // check subdomains: a.b.example.com -> example.com
  const parts = domain.split('.')
  for (let i = 1; i < parts.length; i++) {
    const suffix = parts.slice(i).join('.')
    if (BLOCKED_SET.has(suffix)) return true
  }
  return false
}

export type LicenseRow = {
  label: string
  total?: number
  hrOnly?: number
}

export type ScenarioKey =
  | 's4_onprem'
  | 'core_hybrid_1'
  | 's4_private_cloud'
  | 'core_hybrid_2'
  | 'full_sf'

export type ScenarioState = Record<ScenarioKey, { planned: boolean; started: boolean }>

export type HrAnswers = {
  // — Section 1: Ausgangslage HR-System/e —
  baseSystem?: 'SAP ERP HCM' | 'SAP HCM in S/4HANA' | 'Other'
  baseSystemOther?: string
  operation?: 'In-house' | 'Hosting'

  // — Section 2: IST-Situation — (subset + common fields)
  activeEmployees?: number
  timeEvalUsers?: number
  payrollUsers?: number
  externalManaged?: number
  pensionPayouts?: number

  coreHcmSystem?: 'This system' | 'Other'
  coreHcmOther?: string
  release?: string
  database?: string

  opsIntegratedErp?: boolean
  opsSeparateInfra?: boolean
  opsOnPrem?: boolean
  opsHosted?: boolean

  features?: string[] // e.g., ['PA/OM','PT','PY','LSO','FI-TV','e-Recruiting']
  selfServices?: 'None' | 'FIORI' | 'WDA' | 'WDJ'
  notes?: string

  s4Readiness?: 'Yes' | 'No'
  s4Date?: string
  sfReadiness?: 'Yes' | 'No'
  sfDate?: string

  // — Section 3: SOLL-Situation (Licenses) —
  licenses?: LicenseRow[]

  // — Section 4: Transformationsszenario & Zielbild —
  scenarios?: ScenarioState

  // — Section 5: Other Comments —
  otherComments?: string
}

interface WizardProps {
  onComplete?: (payload: any) => void
  initial?: Partial<HrAnswers>
  submitting?: boolean
  submitted?: boolean
}

const TEXT = {
  step: (n: number) => `Schritt ${n} von 6`,
}
// const blockedDomains = ['gmail.com', 'yahoo.com', 'example.org']

const defaultLicenses: LicenseRow[] = [
  { label: 'Professional Users' },
  { label: 'Limited Professional Users' },
  { label: 'Employee Users' },
  { label: 'Employee Self-Service Users' },
  { label: 'Manager Self-Service Users' },
  { label: 'Learning Users' },
  { label: 'Payroll Processing Engine' },
  { label: 'Pension Fund Engine' },
]

const defaultScenarios: ScenarioState = {
  s4_onprem: { planned: false, started: false },
  core_hybrid_1: { planned: false, started: false },
  s4_private_cloud: { planned: false, started: false },
  core_hybrid_2: { planned: false, started: false },
  full_sf: { planned: false, started: false },
}

const BETRIEB_OPTIONS = [
  { key: 'opsIntegratedErp', label: 'Integriert ins ERP' },
  { key: 'opsSeparateInfra', label: 'Separate Infrastruktur' },
  { key: 'opsOnPrem', label: 'Eigenes Rechenzentrum' },
  { key: 'opsHosted', label: 'Externes Hosting' },
]

export default function HrLandscapeWizard({
  onComplete,
  initial,
  submitting,
  submitted,
}: WizardProps) {
  const [step, setStep] = useState(1)
  const [contact, setContact] = useState({ name: '', email: '', phone: '' })
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const sectionRef = useRef<HTMLDivElement>(null)

  const [answers, setAnswers] = useState<HrAnswers>({
    licenses: defaultLicenses,
    scenarios: defaultScenarios,
    ...initial,
  })

  // const isValidEmail = (email: string) =>
  //     /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  // const isValidEmail = (email: string) => {
  //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false
  //     const domain = email.split('@')[1].toLowerCase()
  //     return !blockedDomains.includes(domain)
  // }
  const isValidEmail = (email: string) => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false
    const domain = email.split('@')[1]?.toLowerCase() || ''
    // exact domain or subdomain
    for (const d of BLOCKED_SET) {
      if (domain === d || domain.endsWith(`.${d}`)) return false
    }
    return true
  }
  const [emailError, setEmailError] = useState('')

  const canNext = useMemo(
    () => (step === 5 ? !!contact.email && isValidEmail(contact.email) : true),
    [step, contact.email],
  )
  const next = () => {
    if (canNext) {
      setDirection('next')
      setStep((s) => Math.min(5, s + 1))
    }
  }
  const prev = () => {
    setDirection('prev')
    setStep((s) => Math.max(1, s - 1))
  }
  const getAnimClass = () => (direction === 'next' ? 'slide-in-right' : 'slide-in-left')
  const toggleArrayItem = (key: keyof HrAnswers, value: string) => {
    const arr = new Set([...((answers[key] as string[] | undefined) || [])])
    if (arr.has(value)) arr.delete(value)
    else arr.add(value)
    setAnswers((a) => ({ ...a, [key]: Array.from(arr) }))
  }
  const setLicense = (idx: number, field: 'total' | 'hrOnly', val: number) => {
    setAnswers((a) => {
      const list = (a.licenses || []).map((row, i) =>
        i === idx ? { ...row, [field]: Number.isNaN(val) ? undefined : val } : row,
      )
      return { ...a, licenses: list }
    })
  }
  const setScenario = (key: ScenarioKey, field: 'planned' | 'started', val: boolean) => {
    setAnswers((a) => ({
      ...a,
      scenarios: {
        ...(a.scenarios || defaultScenarios),
        [key]: {
          ...(a.scenarios?.[key] || {
            planned: false,
            started: false,
          }),
          [field]: val,
        },
      },
    }))
  }
  useEffect(() => {
    if (sectionRef.current) {
      sectionRef.current.scrollTop = 0
      sectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }, [step])

  useEffect(() => {
    if (submitted) setStep(6)
  }, [submitted])
  return (
    <div className="mx-auto max-w-3xl">
      <style>
        {`
                .slide-in-right {
                    animation: slideInRight 0.5s cubic-bezier(.4,0,.2,1);
                }
                .slide-in-left {
                    animation: slideInLeft 0.5s cubic-bezier(.4,0,.2,1);
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(60px);}
                    to { opacity: 1; transform: translateX(0);}
                }
                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-60px);}
                    to { opacity: 1; transform: translateX(0);}
                }
                `}
      </style>
      {/* ——————————————————— Step 1 ——————————————————— */}
      {step === 1 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Schritt 1: Ausgangslage HR-System/e</h3>

          <div>
            <label className="mb-2 block font-medium">Welches System dient als Basis?</label>
            <div className="grid gap-2">
              {[
                {
                  v: 'SAP ERP HCM',
                  l: 'SAP ERP HCM (Business Suite) – End of Maintenance 2027',
                },
                {
                  v: 'SAP HCM in S/4HANA',
                  l: 'SAP HCM in SAP S/4HANA (Compatibility Pack) – End of Term 2025',
                },
                { v: 'Other', l: 'Anderes' },
              ].map((o) => (
                <label key={o.v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="baseSystem"
                    value={o.v}
                    checked={answers.baseSystem === (o.v as any)}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        baseSystem: e.target.value as any,
                      })
                    }
                  />
                  <span>{o.l}</span>
                </label>
              ))}
            </div>
            {answers.baseSystem === 'Other' && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Anderes "
                value={answers.baseSystemOther || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    baseSystemOther: e.target.value,
                  })
                }
              />
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium">Wie erfolgt der Betrieb?</label>
            <div className="grid gap-2">
              {[
                {
                  v: 'In-house',
                  l: 'Eigenes Rechenzentrum (In-house)',
                },
                {
                  v: 'Hosting',
                  l: 'Fremdes Rechenzentrum (Hosting, inkl. Basisbetrieb)',
                },
              ].map((o) => (
                <label key={o.v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="operation"
                    value={o.v}
                    checked={answers.operation === (o.v as any)}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        operation: e.target.value as any,
                      })
                    }
                  />
                  <span>{o.l}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ——————————————————— Step 2 ——————————————————— */}
      {step === 2 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Schritt 2: IST-Situation</h3>

          {[
            {
              key: 'activeEmployees',
              label: '# der Aktiven Mitarbeiter im HCM-System',
            },
            {
              key: 'timeEvalUsers',
              label: '# der Mitarbeiter, die Time Evaluation (RPTIME) nutzen',
            },
            {
              key: 'payrollUsers',
              label: '# der Mitarbeiter & Rentner, die Payroll (RPCALC) nutzen',
            },
            {
              key: 'externalManaged',
              label: '# der Externen, die im HCM-System verwaltet werden',
            },
            {
              key: 'pensionPayouts',
              label: '# der Personen für die Pension Fund / bAV aktiv ausgezahlt',
            },
          ].map((f) => (
            <div key={f.key}>
              <label className="mb-1 block">{f.label}</label>
              <input
                type="number"
                className="w-full rounded border p-2"
                value={(answers as any)[f.key] ?? ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    [f.key]: e.target.value === '' ? undefined : Number(e.target.value),
                  })
                }
              />
            </div>
          ))}

          <div>
            <label className="mb-1 block">Führendes Core HCM-System</label>
            <div className="grid gap-2">
              {[
                { v: 'This system', l: 'Dieses System' },
                { v: 'Other', l: 'Anderes' },
              ].map((o) => (
                <label key={o.v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="coreHcmSystem"
                    value={o.v}
                    checked={answers.coreHcmSystem === (o.v as any)}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        coreHcmSystem: e.target.value as any,
                      })
                    }
                  />
                  <span>{o.l}</span>
                </label>
              ))}
            </div>
            {answers.coreHcmSystem === 'Other' && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Anderes "
                value={answers.coreHcmOther || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    coreHcmOther: e.target.value,
                  })
                }
              />
            )}
          </div>

          <div className="grid gap-4 laptop:grid-cols-2">
            <div>
              <label className="mb-1 block">Release des HCM-Systems</label>
              <input
                className="w-full rounded border p-2"
                value={answers.release || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    release: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block">Datenbank des HCM-Systems</label>
              <input
                className="w-full rounded border p-2"
                value={answers.database || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    database: e.target.value,
                  })
                }
              />
            </div>
          </div>

          <fieldset className="mt-2">
            <legend className="mb-2 font-medium">Betrieb des HCM-Systems</legend>
            {BETRIEB_OPTIONS.map((o) => (
              <label key={o.key} className="block">
                <input
                  type="checkbox"
                  checked={(answers as any)[o.key] || false}
                  onChange={(e) =>
                    setAnswers({
                      ...answers,
                      [o.key]: e.target.checked,
                    })
                  }
                />{' '}
                {o.label}
              </label>
            ))}
          </fieldset>

          <fieldset className="mt-2">
            <legend className="mb-2 font-medium">Weitere Funktionalitäten</legend>
            {['PA/OM', 'PT', 'PY', 'LSO', 'FI-TV', 'e-Recruiting'].map((feat) => (
              <label key={feat} className="block">
                <input
                  type="checkbox"
                  checked={answers.features?.includes(feat) || false}
                  onChange={() => toggleArrayItem('features', feat)}
                />{' '}
                {feat}
              </label>
            ))}
          </fieldset>

          <div>
            <label className="mb-1 block">Self-Services</label>
            <div className="grid gap-2">
              {[
                { v: 'None', l: 'Keine' },
                { v: 'FIORI', l: 'Basieren auf FIORI' },
                { v: 'WDA', l: 'Basieren auf WebDynpro ABAP' },
                { v: 'WDJ', l: 'Basieren auf WebDynpro JAVA' },
              ].map((o) => (
                <label key={o.v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="selfServices"
                    value={o.v}
                    checked={answers.selfServices === (o.v as any)}
                    onChange={(e) =>
                      setAnswers({
                        ...answers,
                        selfServices: e.target.value as any,
                      })
                    }
                  />
                  <span>{o.l}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block">Bemerkungen</label>
            <textarea
              className="w-full rounded border p-2"
              value={answers.notes || ''}
              onChange={(e) =>
                setAnswers({
                  ...answers,
                  notes: e.target.value,
                })
              }
            />
          </div>

          <div className="grid gap-4 laptop:grid-cols-2">
            <div>
              <label className="mb-1 block">S/4HANA Readiness Check gemacht?</label>
              <select
                className="w-full rounded border p-2"
                value={answers.s4Readiness || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    s4Readiness: (e.target.value || undefined) as any,
                  })
                }
              >
                <option value="">—</option>
                <option value="Yes">Ja</option>
                <option value="No">Nein</option>
              </select>
              <input
                type="date"
                className="mt-2 w-full rounded border p-2"
                value={answers.s4Date || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    s4Date: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <label className="mb-1 block">SuccessFactors Readiness Check gemacht?</label>
              <select
                className="w-full rounded border p-2"
                value={answers.sfReadiness || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    sfReadiness: (e.target.value || undefined) as any,
                  })
                }
              >
                <option value="">—</option>
                <option value="Yes">Ja</option>
                <option value="No">Nein</option>
              </select>
              <input
                type="date"
                className="mt-2 w-full rounded border p-2"
                value={answers.sfDate || ''}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    sfDate: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </section>
      )}

      {/* ——————————————————— Step 3 ——————————————————— */}
      {step === 3 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Schritt 3: SOLL-Situation – Lizenzen</h3>
          <div className="overflow-auto rounded border">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-2">Lizenz</th>
                  <th className="px-3 py-2">Lizenzen aktuell</th>
                  <th className="px-3 py-2">Davon nur für HR</th>
                </tr>
              </thead>
              <tbody>
                {(answers.licenses || []).map((row, i) => (
                  <tr key={row.label} className="border-t">
                    <td className="whitespace-nowrap px-3 py-2">{row.label}</td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        className="w-28 rounded border p-1"
                        value={row.total ?? ''}
                        onChange={(e) => setLicense(i, 'total', Number(e.target.value))}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        className="w-28 rounded border p-1"
                        value={row.hrOnly ?? ''}
                        onChange={(e) => setLicense(i, 'hrOnly', Number(e.target.value))}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ——————————————————— Step 4 ——————————————————— */}
      {step === 4 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Schritt 4: Transformationsszenario & Zielbild</h3>
          <div className="grid gap-4">
            {(
              [
                ['s4_onprem', 'HCM for S/4HANA, On-Premise'],
                ['core_hybrid_1', 'Core Hybrid 1: HCM for S/4HANA + SuccessFactors'],
                ['s4_private_cloud', 'HCM for S/4HANA, Private Cloud'],
                [
                  'core_hybrid_2',
                  'Core Hybrid 2: HCM for S/4HANA + SuccessFactors (Private Cloud)',
                ],
                ['full_sf', 'Full SuccessFactors Cloud'],
              ] as [ScenarioKey, string][]
            ).map(([key, label]) => (
              <div key={key} className="rounded border p-3">
                <div className="mb-2 font-medium">{label}</div>
                <label className="mr-6 inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!!answers.scenarios?.[key]?.planned}
                    onChange={(e) => setScenario(key, 'planned', e.target.checked)}
                  />
                  <span>Geplant</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={!!answers.scenarios?.[key]?.started}
                    onChange={(e) => setScenario(key, 'started', e.target.checked)}
                  />
                  <span>Bereits gestartet</span>
                </label>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ——————————————————— Step 5 ——————————————————— */}
      {step === 5 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Schritt 5: Ihre Kontaktdaten</h3>
          <div>
            <label className="mb-1 block">
              Name <span className="text-xs text-gray-400">(optional)</span>
            </label>
            <input
              className="w-full rounded border p-2"
              value={contact.name}
              autoComplete="off"
              onChange={(e) => setContact({ ...contact, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block">
              E-Mail <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="w-full rounded border p-2"
              value={contact.email}
              required
              autoComplete="off"
              onChange={(e) => {
                const val = e.target.value
                setContact({ ...contact, email: val })

                const domain = val.split('@')[1]
                if (isBlockedDomain(domain)) {
                  setEmailError(`Emails from ${domain} are not allowed.`)
                } else {
                  setEmailError('')
                }
              }}
            />
            {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
          </div>
          <div>
            <label className="mb-1 block">
              Telefon <span className="text-xs text-gray-400">(optional)</span>
            </label>
            <input
              className="w-full rounded border p-2"
              value={contact.phone}
              autoComplete="off"
              onChange={(e) =>
                setContact({
                  ...contact,
                  phone: e.target.value,
                })
              }
            />
          </div>
          <div>
            <label className="mb-1 block">
              Sonstige Bemerkungen <span className="text-xs text-gray-400">(optional)</span>:
            </label>
            <textarea
              className="w-full rounded border p-2"
              value={answers.otherComments || ''}
              onChange={(e) =>
                setAnswers({
                  ...answers,
                  otherComments: e.target.value,
                })
              }
            />
          </div>
        </section>
      )}
      {/* ——————————————————— Step 6 ——————————————————— */}
      {step === 6 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Geschafft!</h3>
          <p className="mb-4 mt-8 text-gray-700">
            Vielen Dank, dass Sie den <b>HR Transformation Navigator</b> ausgefüllt haben. Ihre
            Antworten sind ein wertvoller Schritt, um den Status quo Ihrer HR-Systeme transparent zu
            machen und den Weg in die Zukunft klarer zu sehen.
          </p>
          <p className="mb-4 text-gray-700">
            Unser Team wertet die Ergebnisse aus und meldet sich in Kürze bei Ihnen mit einer
            individuellen Einschätzung und Empfehlungen. Sollten Sie zwischenzeitlich Fragen haben,
            sind wir unter{' '}
            <Link className="text-[#004F9E]" href={'mailto:kommunikation@zalaris.de'}>
              kommunikation@zalaris.de
            </Link>{' '}
            für Sie erreichbar.
          </p>
        </section>
      )}
      {/* ——————————————————— Nav ——————————————————— */}
      {step < 6 && (
        <div className="mt-8 flex items-center justify-between">
          {/* Back button (hidden on step 1) */}
          <div>
            {step > 1 && (
              <button
                className="rounded border border-orange bg-white px-4 py-2 text-orange transition hover:bg-additional_light_orange"
                onClick={prev}
                disabled={step === 1}
              >
                Zurück
              </button>
            )}
          </div>

          {/* Step counter */}
          <div className="text-center text-sm text-gray-600">{TEXT.step(step)}</div>

          {/* Right-side action (Weiter or Submit) */}
          <div>
            {step === 5 ? (
              onComplete && (
                <button
                  className="inline-flex items-center gap-2 rounded bg-orange_200 px-4 py-2 text-white transition hover:bg-orange_300 disabled:opacity-50"
                  onClick={() => onComplete(buildZapierPayload(answers, contact))}
                  disabled={!canNext || !!submitting}
                >
                  {submitting && (
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeOpacity=".25"
                        strokeWidth="4"
                      />
                      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="4" />
                    </svg>
                  )}
                  {submitting ? 'Submitting' : 'Submit'}
                </button>
              )
            ) : (
              <button
                className="rounded bg-orange px-4 py-2 text-white transition hover:bg-orange_200 disabled:opacity-50"
                onClick={next}
                disabled={!canNext}
              >
                Weiter
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function buildZapierPayload(
  answers: HrAnswers,
  contact: { name: string; email: string; phone?: string },
) {
  const questionMap: Record<string, string> = {
    baseSystem: 'Welches System dient als Basis?',
    baseSystemOther: 'Anderes Basissystem',
    operation: 'Wie erfolgt der Betrieb?',
    activeEmployees: '# der Aktiven Mitarbeiter im HCM-System',
    timeEvalUsers: '# der Mitarbeiter, die Time Evaluation (RPTIME) nutzen',
    payrollUsers: '# der Mitarbeiter & Rentner, die Payroll (RPCALC) nutzen',
    externalManaged: '# der Externen, die im HCM-System verwaltet werden',
    pensionPayouts: '# der Personen für die Pension Fund / bAV aktiv ausgezahlt',
    coreHcmSystem: 'Führendes Core HCM-System',
    coreHcmOther: 'Anderes Core HCM-System',
    release: 'Release des HCM-Systems',
    database: 'Datenbank des HCM-Systems',
    features: 'Weitere Funktionalitäten',
    selfServices: 'Self-Services',
    notes: 'Bemerkungen',
    s4Readiness: 'S/4HANA Readiness Check gemacht?',
    s4Date: 'S/4HANA Readiness Check Datum',
    sfReadiness: 'SuccessFactors Readiness Check gemacht?',
    sfDate: 'SuccessFactors Readiness Check Datum',
    licenses: 'Lizenzen',
    scenarios: 'Transformationsszenario & Zielbild',
    otherComments: 'Sonstige Bemerkungen',
  }
  const betriebDesHcmSystems = BETRIEB_OPTIONS.filter(
    (opt) => answers[opt.key as keyof HrAnswers],
  ).map((opt) => opt.label)
  const features = answers.features && Array.isArray(answers.features) ? answers.features : []

  // --- FLATTEN LICENSES ---
  const licenses: Record<string, any> = {}
  if (answers.licenses && Array.isArray(answers.licenses)) {
    answers.licenses.forEach((l) => {
      if (l.label) {
        licenses[l.label] = { total: l.total, hrOnly: l.hrOnly }
      }
    })
  }

  // --- FLATTEN SCENARIOS ---
  const scenarioLabels: Record<string, string> = {
    s4_onprem: 'HCM for S/4HANA, On-Premise',
    core_hybrid_1: 'Core Hybrid 1: HCM for S/4HANA + SuccessFactors',
    s4_private_cloud: 'HCM for S/4HANA, Private Cloud',
    core_hybrid_2: 'Core Hybrid 2: HCM for S/4HANA + SuccessFactors (Private Cloud)',
    full_sf: 'Full SuccessFactors Cloud',
  }
  const scenarios: Record<string, boolean> = {}
  if (answers.scenarios) {
    Object.entries(answers.scenarios).forEach(([key, val]) => {
      const label = scenarioLabels[key] || key
      scenarios[`${label} (planned)`] = !!val.planned
      scenarios[`${label} (started)`] = !!val.started
    })
  }

  // --- BUILD PAYLOAD ---
  const payload: Record<string, any> = {}
  Object.entries(answers).forEach(([key, value]) => {
    if (key === 'features' || key === 'licenses' || key === 'scenarios') return
    if (key.startsWith('ops')) return
    if (value === undefined) return
    payload[questionMap[key] || key] = value
  })
  payload['Betrieb des HCM-Systems'] = betriebDesHcmSystems
  if (features.length) payload['Weitere Funktionalitäten'] = features

  // Add flattened licenses
  Object.entries(licenses).forEach(([label, obj]) => {
    payload[label] = obj
  })

  // Add flattened scenarios
  Object.entries(scenarios).forEach(([label, val]) => {
    payload[label] = val
  })

  payload.contact = { ...contact }
  // console.log('Final payload before contact:', payload)
  return payload
}
