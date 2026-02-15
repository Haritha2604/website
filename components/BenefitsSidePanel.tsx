import type { CategoryTypeV2 } from 'lib/types'

import AlternativeOverview from './AlternativeOverview'

interface BenefitsSidePanelProps {
  content?: CategoryTypeV2['benefitsSidePanel']
}

export default function BenefitsSidePanel({ content }: BenefitsSidePanelProps) {
  if (!content) return null

  return <AlternativeOverview content={content} />
}
