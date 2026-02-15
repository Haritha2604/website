import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import blockedDomainsJson from './blocked-domains.json'

/** —————————————————————————— Types —————————————————————————— */

export type EUSurveyContact = {
  name?: string
  email: string
  phone?: string
  consent?: boolean
}

type HQLocation = 'Finland' | 'Sweden' | 'Norway' | 'Denmark' | 'Other'
type Seniority =
  | 'C-Level / Executive'
  | 'Vice President / Director'
  | 'Manager / Team Lead'
  | 'Specialist / Practitioner/ HR Business Partner'
  | 'Consultant / External Partner'
type DeptFunc =
  | 'HR / People & Culture'
  | 'Payroll'
  | 'Compensation/ Benefits & Rewards'
  | 'HR Technology / HR Systems / HRIS'
  | 'Finance'
  | 'Legal/Compliance'
  | 'Other'
type CompanySize =
  | '<1000 employees'
  | '1000-1,999 employees'
  | '2,000–4,999 employees'
  | '5,000–9,999 employees'
  | '10,000–19,999 employees'
  | '20,000+ employees'
type CountriesEU = '1–4' | '5–9' | '10–20' | '21+'
type Industry =
  | 'Automotive'
  | 'Construction & Real Estate'
  | 'Education'
  | 'Energy & Utilities'
  | 'Financial Services & Banking'
  | 'Healthcare & Life Sciences'
  | 'Insurance'
  | 'Manufacturing'
  | 'Non-Profit / Non-Governmental Organisation'
  | 'Pharmaceuticals'
  | 'Public Sector & Government'
  | 'Retail & Consumer Goods'
  | 'Technology & Software'
  | 'Telecommunications'
  | 'Transportation & Logistics'
  | 'Other'

type Familiarity =
  | 'Very familiar – understand what is required'
  | 'Somewhat familiar – know the basics'
  | 'Heard of it, but not sure what is means'
  | 'Not familiar at all'
type PrepStatus =
  | 'Yes, fully started – activities well underway'
  | 'In progress – some steps taken'
  | 'Planning – discussions begun but no actions'
  | 'Not started yet'
type SystemsReadiness =
  | 'Systems are ready and tested'
  | 'Implementation is in progress'
  | 'Plans are defined, but not yet implemented'
  | 'No system work or processes started'
type LeadershipEngagement =
  | 'Highly engaged – clear ownership and communication'
  | 'Moderately engaged – some involvement'
  | 'Limited engagement – low priority'
  | 'Not engaged at all'

// ⬇️ Added "Not sure"
type JobArchitecture = 'Yes' | 'Partially' | 'No' | 'Not sure'
type SalaryRangeAds =
  | 'Yes – for all roles and countries'
  | 'Yes – for some roles or countries'
  | 'No – but we will communicate this directly with applicants, not via job advertisements'
  | 'We have not decided our approach here yet'
  | 'Not sure'

type EmployeeRequestInfo =
  | 'Yes – process defined and operating'
  | 'In progress – under design or pilot'
  | 'No – not yet in place'
  | 'Not sure'
type IntegrationExtent =
  | 'Fully aligned – fully integrated with all relevant HR processes'
  | 'Partially aligned – some connections exist, but not comprehensive'
  | 'Planning integration – integration is in progress or under consideration'
  | 'No alignment yet – no integration with HR processes at this stage'
type SFReportingChoice =
  | 'Yes, we already use SAP SuccessFactors for the EU Pay Transparency reporting.'
  | 'No, we don’t use SAP SuccessFactors yet, but plan to use it in the future.'
  | 'No, we already have another system than SAP SuccessFactors in use.'
  | 'No, we plan to use other system(s) than SAP SuccessFactors for this.'
  | 'Yes, but we will use both SAP SuccessFactors and 3rd party systems for reporting.'

type ChallengesKey =
  | 'Insufficient Data quality and availability'
  | 'Cultural and communication resistance'
  | 'Lack of Pay transparency process and relevant job architecture'
  | 'Lack of tools or technology'
  | 'Limited internal resources'
  | 'Lack of top management support'
  | 'Other'

type AIRelevance =
  | 'Critical – it will change the way we work'
  | 'Important – it can help with data and insights'
  | 'Nice to have – might be used occasionally'
  | 'Not a priority – no real value identified'

type Advisors =
  | 'Internal HR / Reward team'
  | 'Internal Legal / Compliance team'
  | 'External legal firm or employment law advisor'
  | 'SAP or technology partner'
  | 'HR or payroll outsourcing provider'
  | 'External consulting firm'
  | 'No external or formal advisor yet'
  | 'Other'

type DemoInterest = 'Yes' | 'Maybe later' | 'No'

export type EUSurveyAnswers = {
  // Organisation Profile
  hqLocation?: HQLocation
  hqLocationOther?: string
  seniority?: Seniority
  department?: DeptFunc
  departmentOther?: string
  companySize?: CompanySize
  countriesInEU?: CountriesEU
  industry?: Industry
  industryOther?: string

  // Awareness & Readiness
  familiarity?: Familiarity
  prepStatus?: PrepStatus
  systemsReadiness?: SystemsReadiness
  leadershipEngagement?: LeadershipEngagement

  // Policy, Systems & Processes
  jobArchitecture?: JobArchitecture
  salaryRangeAds?: SalaryRangeAds
  employeeRequestInfo?: EmployeeRequestInfo
  integrationExtent?: IntegrationExtent
  sfReportingChoice?: SFReportingChoice

  // Challenges & Priorities
  challenges?: ChallengesKey[]
  challengesOther?: string
  aiRelevance?: AIRelevance

  // Future Plans & Interest
  vision?: string
  advisors?: Advisors[]
  advisorsOther?: string
  demoInterest?: DemoInterest
}

/** —————————————————————————— Blocked domains —————————————————————————— */

const BLOCKED_SET: ReadonlySet<string> = new Set(
  (blockedDomainsJson as string[]).map((d) => d.toLowerCase()),
)
function isBlockedDomain(domain: string | undefined) {
  if (!domain) return false
  const lower = domain.toLowerCase()
  if (BLOCKED_SET.has(lower)) return true
  const parts = lower.split('.')
  for (let i = 1; i < parts.length; i++) {
    const suffix = parts.slice(i).join('.')
    if (BLOCKED_SET.has(suffix)) return true
  }
  return false
}

/** —————————————————————————— Component —————————————————————————— */

type WizardProps = {
  onComplete: (answers: EUSurveyAnswers, contact: EUSurveyContact) => void
  initial?: Partial<EUSurveyAnswers>
  submitting?: boolean
  submitted?: boolean
}

const TEXT = {
  step: (n: number, total: number) => `Step ${n} of ${total}`,
}
const TOTAL_STEPS = 7 // 1..6 forms + 7 = completion

export default function EUPayTransparencyWizard({
  onComplete,
  initial,
  submitting,
  submitted,
}: WizardProps) {
  const [step, setStep] = useState<number>(1)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [answers, setAnswers] = useState<EUSurveyAnswers>({ ...initial })
  const [contact, setContact] = useState<EUSurveyContact>({
    email: '',
    consent: false,
  })
  const [emailError, setEmailError] = useState<string>('')

  const sectionRef = useRef<HTMLDivElement>(null)

  // 👇 Contact required only if demo interest is Yes / Maybe later
  const needsContact = useMemo(
    () => answers.demoInterest === 'Yes' || answers.demoInterest === 'Maybe later',
    [answers.demoInterest],
  )

  // ——— Validation per step (all required except "vision" + contact unless needed) ———
  const isStepComplete = useCallback(
    (s: number) => {
      if (s === 1) {
        return (
          !!answers.hqLocation &&
          (answers.hqLocation !== 'Other' || !!answers.hqLocationOther) &&
          !!answers.seniority &&
          !!answers.department &&
          (answers.department !== 'Other' || !!answers.departmentOther) &&
          !!answers.companySize &&
          !!answers.countriesInEU &&
          !!answers.industry &&
          (answers.industry !== 'Other' || !!answers.industryOther)
        )
      }
      if (s === 2) {
        return (
          !!answers.familiarity &&
          !!answers.prepStatus &&
          !!answers.systemsReadiness &&
          !!answers.leadershipEngagement
        )
      }
      if (s === 3) {
        return (
          !!answers.jobArchitecture &&
          !!answers.salaryRangeAds &&
          !!answers.employeeRequestInfo &&
          !!answers.integrationExtent &&
          !!answers.sfReportingChoice
        )
      }
      if (s === 4) {
        const selected = answers.challenges || []
        return (
          Array.isArray(selected) &&
          selected.length > 0 &&
          !!answers.aiRelevance &&
          (!selected.includes('Other') || !!answers.challengesOther)
        )
      }
      if (s === 5) {
        // Vision optional
        return (
          Array.isArray(answers.advisors) &&
          answers.advisors.length > 0 &&
          (!(answers.advisors || []).includes('Other') || !!answers.advisorsOther) &&
          !!answers.demoInterest
        )
      }
      if (s === 6) {
        if (!needsContact) return true
        const validEmail =
          !!contact.email &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) &&
          !isBlockedDomain(contact.email.split('@')[1])
        return !!contact.name && validEmail && !!contact.consent
      }
      return true
    },
    [answers, contact, needsContact],
  )

  const canNext = useMemo(() => isStepComplete(step), [step, isStepComplete])

  const next = () => {
    if (!canNext) return
    setDirection('next')
    setStep((s) => Math.min(TOTAL_STEPS, s + 1))
  }
  const prev = () => {
    setDirection('prev')
    setStep((s) => Math.max(1, s - 1))
  }
  const getAnimClass = () => (direction === 'next' ? 'slide-in-right' : 'slide-in-left')

  const toggleMulti = <T extends string>(key: keyof EUSurveyAnswers, option: T) => {
    const curr = new Set<string>([...(((answers as any)[key] as string[]) || [])])
    if (curr.has(option)) curr.delete(option)
    else curr.add(option)
    setAnswers((a) => ({ ...a, [key]: Array.from(curr) as any }))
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
    if (submitted) setStep(TOTAL_STEPS)
  }, [submitted])

  return (
    <div className="max-w-3xl">
      <style>{`
        .slide-in-right { animation: slideInRight 0.45s cubic-bezier(.4,0,.2,1); }
        .slide-in-left { animation: slideInLeft 0.45s cubic-bezier(.4,0,.2,1); }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(60px);} to { opacity: 1; transform: translateX(0);} }
        @keyframes slideInLeft { from { opacity: 0; transform: translateX(-60px);} to { opacity: 1; transform: translateX(0);} }
      `}</style>

      {/* ————————— Step 1: Organisation Profile ————————— */}
      {step === 1 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Organisation Profile</h3>

          {/* 1. HQ Location */}
          <div>
            <label className="mb-2 block font-semibold">HQ Location</label>
            <div className="grid gap-2">
              {(['Finland', 'Sweden', 'Norway', 'Denmark', 'Other'] as HQLocation[]).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="hqLocation"
                    value={v}
                    checked={answers.hqLocation === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        hqLocation: e.target.value as HQLocation,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
            {answers.hqLocation === 'Other' && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Please specify"
                value={answers.hqLocationOther || ''}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    hqLocationOther: e.target.value,
                  }))
                }
              />
            )}
          </div>

          {/* 2. Seniority */}
          <div>
            <label className="mb-2 block font-semibold">Seniority level</label>
            <div className="grid gap-2">
              {(
                [
                  'C-Level / Executive',
                  'Vice President / Director',
                  'Manager / Team Lead',
                  'Specialist / Practitioner/ HR Business Partner',
                  'Consultant / External Partner',
                ] as Seniority[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="seniority"
                    value={v}
                    checked={answers.seniority === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        seniority: e.target.value as Seniority,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 3. Department / Function */}
          <div>
            <label className="mb-2 block font-semibold">Department / Function</label>
            <div className="grid gap-2">
              {(
                [
                  'HR / People & Culture',
                  'Payroll',
                  'Compensation/ Benefits & Rewards',
                  'HR Technology / HR Systems / HRIS',
                  'Finance',
                  'Legal/Compliance',
                  'Other',
                ] as DeptFunc[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="department"
                    value={v}
                    checked={answers.department === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        department: e.target.value as DeptFunc,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
            {answers.department === 'Other' && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Please specify"
                value={answers.departmentOther || ''}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    departmentOther: e.target.value,
                  }))
                }
              />
            )}
          </div>

          {/* 4. Company Size */}
          <div>
            <label className="mb-2 block font-semibold">Company Size (Global)</label>
            <div className="grid gap-2">
              {(
                [
                  '<1000 employees',
                  '1000-1,999 employees',
                  '2,000–4,999 employees',
                  '5,000–9,999 employees',
                  '10,000–19,999 employees',
                  '20,000+ employees',
                ] as CompanySize[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="companySize"
                    value={v}
                    checked={answers.companySize === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        companySize: e.target.value as CompanySize,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 5. Countries in EU */}
          <div>
            <label className="mb-2 block font-semibold">
              Number of Countries your Organisation Operates within the EU
            </label>
            <div className="grid gap-2">
              {(['1–4', '5–9', '10–20', '21+'] as CountriesEU[]).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="countriesInEU"
                    value={v}
                    checked={answers.countriesInEU === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        countriesInEU: e.target.value as CountriesEU,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 6. Industry */}
          <div>
            <label className="mb-2 block font-semibold">Industry</label>
            <div className="grid gap-2">
              {(
                [
                  'Automotive',
                  'Construction & Real Estate',
                  'Education',
                  'Energy & Utilities',
                  'Financial Services & Banking',
                  'Healthcare & Life Sciences',
                  'Insurance',
                  'Manufacturing',
                  'Non-Profit / Non-Governmental Organisation',
                  'Pharmaceuticals',
                  'Public Sector & Government',
                  'Retail & Consumer Goods',
                  'Technology & Software',
                  'Telecommunications',
                  'Transportation & Logistics',
                  'Other',
                ] as Industry[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="industry"
                    value={v}
                    checked={answers.industry === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        industry: e.target.value as Industry,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
            {answers.industry === 'Other' && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Please specify"
                value={answers.industryOther || ''}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    industryOther: e.target.value,
                  }))
                }
              />
            )}
          </div>
        </section>
      )}

      {/* ————————— Step 2: Awareness & Readiness ————————— */}
      {step === 2 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Awareness & Readiness</h3>

          {/* 7. Familiarity */}
          <div>
            <label className="mb-2 block font-semibold">
              How familiar are you with the EU Pay Transparency Directive requirements?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Very familiar – understand what is required',
                  'Somewhat familiar – know the basics',
                  'Heard of it, but not sure what is means',
                  'Not familiar at all',
                ] as Familiarity[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="familiarity"
                    value={v}
                    checked={answers.familiarity === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        familiarity: e.target.value as Familiarity,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 8. Prep started */}
          <div>
            <label className="mb-2 block font-semibold">
              Has your HR function started needed preparations?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Yes, fully started – activities well underway',
                  'In progress – some steps taken',
                  'Planning – discussions begun but no actions',
                  'Not started yet',
                ] as PrepStatus[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="prepStatus"
                    value={v}
                    checked={answers.prepStatus === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        prepStatus: e.target.value as PrepStatus,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 9. Systems readiness */}
          <div>
            <label className="mb-2 block font-semibold">
              How well are your systems and processes set up currently?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Systems are ready and tested',
                  'Implementation is in progress',
                  'Plans are defined, but not yet implemented',
                  'No system work or processes started',
                ] as SystemsReadiness[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="systemsReadiness"
                    value={v}
                    checked={answers.systemsReadiness === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        systemsReadiness: e.target.value as SystemsReadiness,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 10. Leadership engagement */}
          <div>
            <label className="mb-2 block font-semibold">
              How engaged is your top management/leadership team?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Highly engaged – clear ownership and communication',
                  'Moderately engaged – some involvement',
                  'Limited engagement – low priority',
                  'Not engaged at all',
                ] as LeadershipEngagement[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="leadershipEngagement"
                    value={v}
                    checked={answers.leadershipEngagement === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        leadershipEngagement: e.target.value as LeadershipEngagement,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ————————— Step 3: Policy, Systems & Processes ————————— */}
      {step === 3 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Policy, Systems & Processes</h3>

          {/* 11. Job architecture */}
          <div>
            <label className="mb-2 block font-semibold">
              Do you have a defined global job architecture or grading framework in place?
            </label>
            <div className="grid gap-2">
              {(['Yes', 'Partially', 'No', 'Not sure'] as JobArchitecture[]).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="jobArchitecture"
                    value={v}
                    checked={answers.jobArchitecture === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        jobArchitecture: e.target.value as JobArchitecture,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 12. Salary ranges in ads */}
          <div>
            <label className="mb-2 block font-semibold">
              Are you planning to publish salary ranges in job advertisements?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Yes – for all roles and countries',
                  'Yes – for some roles or countries',
                  'No – but we will communicate this directly with applicants, not via job advertisements',
                  'We have not decided our approach here yet',
                  'Not sure',
                ] as SalaryRangeAds[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="salaryRangeAds"
                    value={v}
                    checked={answers.salaryRangeAds === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        salaryRangeAds: e.target.value as SalaryRangeAds,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 13. Employee request info */}
          <div>
            <label className="mb-2 block font-semibold">
              Will employees be able to request and receive pay-comparison information?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Yes – process defined and operating',
                  'In progress – under design or pilot',
                  'No – not yet in place',
                  'Not sure',
                ] as EmployeeRequestInfo[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="employeeRequestInfo"
                    value={v}
                    checked={answers.employeeRequestInfo === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        employeeRequestInfo: e.target.value as EmployeeRequestInfo,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 14. Integration extent */}
          <div>
            <label className="mb-2 block font-semibold">
              To what extent are pay transparency principles integrated into key people processes?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Fully aligned – fully integrated with all relevant HR processes',
                  'Partially aligned – some connections exist, but not comprehensive',
                  'Planning integration – integration is in progress or under consideration',
                  'No alignment yet – no integration with HR processes at this stage',
                ] as IntegrationExtent[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="integrationExtent"
                    value={v}
                    checked={answers.integrationExtent === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        integrationExtent: e.target.value as IntegrationExtent,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 15. SF reporting choice */}
          <div>
            <label className="mb-2 block font-semibold">
              Do you already generate or plan to generate EU Pay Transparency reporting based on SAP
              SuccessFactors?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Yes, we already use SAP SuccessFactors for the EU Pay Transparency reporting.',
                  'No, we don’t use SAP SuccessFactors yet, but plan to use it in the future.',
                  'No, we already have another system than SAP SuccessFactors in use.',
                  'No, we plan to use other system(s) than SAP SuccessFactors for this.',
                  'Yes, but we will use both SAP SuccessFactors and 3rd party systems for reporting.',
                ] as SFReportingChoice[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="sfReportingChoice"
                    value={v}
                    checked={answers.sfReportingChoice === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        sfReportingChoice: e.target.value as SFReportingChoice,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ————————— Step 4: Challenges & Priorities ————————— */}
      {step === 4 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Challenges & Priorities</h3>

          {/* 16. Challenges (multi, up to 3) */}
          <div>
            <label className="mb-2 block font-semibold">
              What are your biggest challenges in achieving compliance? (Select up to 3)
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Insufficient Data quality and availability',
                  'Cultural and communication resistance',
                  'Lack of Pay transparency process and relevant job architecture',
                  'Lack of tools or technology',
                  'Limited internal resources',
                  'Lack of top management support',
                  'Other',
                ] as ChallengesKey[]
              ).map((opt) => {
                const selected = (answers.challenges || []) as ChallengesKey[]
                const disabled = selected.length >= 3 && !selected.includes(opt) // limit to 3
                return (
                  <label key={opt} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selected.includes(opt)}
                      disabled={disabled}
                      onChange={() => toggleMulti('challenges', opt)}
                    />
                    <span className={disabled ? 'opacity-60' : ''}>{opt}</span>
                  </label>
                )
              })}
            </div>
            {(answers.challenges || []).includes('Other') && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Please specify"
                value={answers.challengesOther || ''}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    challengesOther: e.target.value,
                  }))
                }
              />
            )}
          </div>

          {/* 17. AI relevance */}
          <div>
            <label className="mb-2 block font-semibold">
              How relevant is AI for your pay transparency work?
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Critical – it will change the way we work',
                  'Important – it can help with data and insights',
                  'Nice to have – might be used occasionally',
                  'Not a priority – no real value identified',
                ] as AIRelevance[]
              ).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="aiRelevance"
                    value={v}
                    checked={answers.aiRelevance === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        aiRelevance: e.target.value as AIRelevance,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ————————— Step 5: Future Plans & Interest ————————— */}
      {step === 5 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Future Plans & Interest</h3>

          {/* 18. Vision (free text, optional) */}
          <div>
            <label className="mb-2 block font-semibold">
              How would you describe your organisation’s vision for fair and transparent pay?
            </label>
            <textarea
              className="w-full rounded border p-2"
              rows={4}
              value={answers.vision || ''}
              onChange={(e) =>
                setAnswers((a) => ({
                  ...a,
                  vision: e.target.value,
                }))
              }
            />
            <p className="mt-1 text-sm text-gray-500">(Optional)</p>
          </div>

          {/* 19. Advisors (multi, required) */}
          <div>
            <label className="mb-2 block font-semibold">
              Who is currently advising or supporting your organisation? (Select all that apply)
            </label>
            <div className="grid gap-2">
              {(
                [
                  'Internal HR / Reward team',
                  'Internal Legal / Compliance team',
                  'External legal firm or employment law advisor',
                  'SAP or technology partner',
                  'HR or payroll outsourcing provider',
                  'External consulting firm',
                  'No external or formal advisor yet',
                  'Other',
                ] as Advisors[]
              ).map((opt) => (
                <label key={opt} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={(answers.advisors || []).includes(opt)}
                    onChange={() => toggleMulti('advisors', opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {(answers.advisors || []).includes('Other') && (
              <input
                className="mt-2 w-full rounded border p-2"
                placeholder="Please specify"
                value={answers.advisorsOther || ''}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    advisorsOther: e.target.value,
                  }))
                }
              />
            )}
          </div>

          {/* 20. Demo interest (required) */}
          <div>
            <label className="mb-2 block font-semibold">
              Would you be interested in a demo of SAP SuccessFactors Pay Transparency features?
            </label>
            <div className="grid gap-2">
              {(['Yes', 'Maybe later', 'No'] as DemoInterest[]).map((v) => (
                <label key={v} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="demoInterest"
                    value={v}
                    checked={answers.demoInterest === v}
                    onChange={(e) =>
                      setAnswers((a) => ({
                        ...a,
                        demoInterest: e.target.value as DemoInterest,
                      }))
                    }
                  />
                  <span>{v}</span>
                </label>
              ))}
            </div>
            {needsContact && (
              <p className="mt-2 text-sm text-gray-600">
                Contact details will be required on the next step.
              </p>
            )}
          </div>
        </section>
      )}

      {/* ————————— Step 6: Contact Details ————————— */}
      {step === 6 && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <h3 className="text-xl font-semibold">Contact Details</h3>
          <p className="text-sm text-gray-600">
            Required only if you would like to receive the research, or you selected <b>Yes</b> or{' '}
            <b>Maybe later</b> for the demo interest
          </p>

          {/* 21. Name */}
          <div>
            <label className="mb-1 block font-semibold">
              Name{' '}
              {needsContact ? (
                <span className="text-red-500">*</span>
              ) : (
                <span className="text-xs text-gray-400">(optional)</span>
              )}
            </label>
            <input
              className="w-full rounded border p-2"
              value={contact.name || ''}
              onChange={(e) =>
                setContact((c) => ({
                  ...c,
                  name: e.target.value,
                }))
              }
              autoComplete="off"
            />
          </div>

          {/* 22. Email */}
          <div>
            <label className="mb-1 block font-semibold">
              Email{' '}
              {needsContact ? (
                <span className="text-red-500">*</span>
              ) : (
                <span className="text-xs text-gray-400">(optional)</span>
              )}
            </label>
            <input
              type="email"
              className="w-full rounded border p-2"
              value={contact.email}
              onChange={(e) => {
                const val = e.target.value
                const domain = val.split('@')[1]
                const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
                if (!val) {
                  setEmailError(needsContact ? 'Email is required.' : '')
                } else if (!isValid) {
                  setEmailError('Please enter a valid email address.')
                } else if (isBlockedDomain(domain)) {
                  setEmailError(`Emails from ${domain} are not allowed.`)
                } else {
                  setEmailError('')
                }
                setContact((c) => ({ ...c, email: val }))
              }}
              required={needsContact}
              autoComplete="off"
            />
            {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
          </div>

          {/* 23. Consent */}
          <div>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={!!contact.consent}
                onChange={(e) =>
                  setContact((c) => ({
                    ...c,
                    consent: e.target.checked,
                  }))
                }
              />
              <span className="font-semibold">
                I agree to be contacted regarding the research findings and related solutions.
                {needsContact && <span className="text-red-500"> *</span>}
              </span>
            </label>
          </div>

          {/* <p className="text-gray-700">
                        For any questions, reach us at{' '}
                        <Link
                            className="text-[#004F9E]"
                            href="mailto:info@zalaris.com"
                        >
                            info@zalaris.com
                        </Link>
                        .
                    </p> */}
        </section>
      )}

      {/* ————————— Step 7: Done ————————— */}
      {step === TOTAL_STEPS && (
        <section ref={sectionRef} className={`space-y-6 ${getAnimClass()}`}>
          <p className="mt-6 text-gray-700">
            <b>Thank you</b> for contributing to this important research. Your insights will support
            better compliance practices and promote fair pay across the Nordic region.
          </p>
          <p className="text-gray-700">
            We’ll share the full research paper with participants who provided contact details. For
            questions, reach us at{' '}
            <Link className="text-[#004F9E]" href="mailto:info@zalaris.com">
              info@zalaris.com
            </Link>
            .
          </p>
        </section>
      )}

      {/* ————————— Nav ————————— */}
      {step < TOTAL_STEPS && (
        <div className="mt-8 flex items-center justify-between">
          <div>
            {step > 1 && (
              <button
                className="rounded border border-orange bg-white px-4 py-2 text-orange transition hover:bg-additional_light_orange"
                onClick={prev}
              >
                Back
              </button>
            )}
          </div>

          <div className="text-center text-sm text-gray-600">{TEXT.step(step, TOTAL_STEPS)}</div>

          <div>
            {step === 6 ? (
              <button
                className="inline-flex items-center gap-2 rounded bg-orange_200 px-4 py-2 text-white transition hover:bg-orange_300 disabled:opacity-50"
                onClick={() => onComplete(answers, contact)}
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
            ) : (
              <div className="group relative inline-block">
                <button
                  className="rounded bg-orange px-4 py-2 text-white transition hover:bg-orange_200 disabled:opacity-50"
                  onClick={next}
                  disabled={!canNext}
                >
                  Next
                </button>

                {/* Tooltip appears to the left when disabled */}
                {!canNext && (
                  <div className="absolute right-full top-1/2 z-10 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md bg-red-600 px-3 py-1 text-xs text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:block group-hover:opacity-100">
                    Answer all required questions
                    <div className="absolute left-full top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-red-600"></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/** —————————————————————————— Payload mapping —————————————————————————— */

const questionMap: Record<keyof EUSurveyAnswers, string> = {
  // Organisation Profile
  hqLocation: '1. HQ Location',
  hqLocationOther: '1. HQ Location (Other)',
  seniority: '2. Seniority level',
  department: '3. Department / Function',
  departmentOther: '3. Department / Function (Other)',
  companySize: '4. Company Size (Global)',
  countriesInEU: '5. Number of Countries in EU',
  industry: '6. Industry',
  industryOther: '6. Industry (Other)',

  // Awareness & Readiness
  familiarity: '7. Familiarity with Directive',
  prepStatus: '8. Preparations started',
  systemsReadiness: '9. Systems & process readiness',
  leadershipEngagement: '10. Leadership engagement',

  // Policy, Systems & Processes
  jobArchitecture: '11. Global job architecture / grading framework',
  salaryRangeAds: '12. Salary ranges in job ads',
  employeeRequestInfo: '13. Employee request / receive pay-comparison info',
  integrationExtent: '14. Integration into HR processes',
  sfReportingChoice: '15. EU PT reporting via SAP SuccessFactors',

  // Challenges & Priorities
  challenges: '16. Challenges',
  challengesOther: '16. Challenges (Other)',

  // D cont.
  aiRelevance: '17. AI relevance',

  // Future Plans & Interest
  vision: '18. Vision for fair & transparent pay',
  advisors: '19. Advisors / support',
  advisorsOther: '19. Advisors (Other)',
  demoInterest: '20. Demo interest (SAP SuccessFactors Pay Transparency)',
}

export function buildZapierPayload(answers: EUSurveyAnswers, contact: EUSurveyContact) {
  const payload: Record<string, any> = {}

  // Map answers to labeled keys
  Object.entries(answers).forEach(([k, v]) => {
    const label = questionMap[k as keyof EUSurveyAnswers] || k
    if (v === undefined || v === '') return
    payload[label] = v
  })

  // Flatten multi-selects as arrays
  if (answers.challenges && answers.challenges.length) {
    payload[questionMap['challenges']] = answers.challenges
  }
  if (answers.advisors && answers.advisors.length) {
    payload[questionMap['advisors']] = answers.advisors
  }

  // Contact block
  payload.contact = {
    name: contact.name || '',
    email: contact.email,
    phone: contact.phone || '',
    consent: !!contact.consent,
  }

  // Extra meta
  payload.meta = {
    survey: 'EU Pay Transparency Readiness',
    locale: 'en',
    submittedAtISO: new Date().toISOString(),
    source: 'eu-pay-transparency-survey',
  }

  return payload
}
