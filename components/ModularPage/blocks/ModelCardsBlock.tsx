import type { ModelCardsBlockType } from 'lib/types'
import SanityImage from '@/components/SanityImage'

import ModelCardsGrid from './shared/ModelCardsGrid'
interface Props {
  block: ModelCardsBlockType
}

const ModelCardsBlock = ({ block }: Props) => {
  const safeBlock = block || ({} as ModelCardsBlockType)
  const { anchorId, background, ringImage, title, cards, includeAnimation, className } = safeBlock

  if (!block) return null

  return (
    <section
      id={anchorId || undefined}
      className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className].filter(Boolean).join(' ')}
    >
      <div className="mp-container">
        <div
          className="relative overflow-hidden rounded-[28px] border border-slate-100"
          style={background ? { background } : { background: '#e6f6ff' }}
        >
          {ringImage && (
            <div className="pointer-events-none absolute right-[-120px] top-[-80px] hidden h-[320px] w-[320px] opacity-90 tab:right-[-40px] tab:top-[-40px] laptop:block">
              <SanityImage asset={ringImage} alt={ringImage?.alt || ''} />
            </div>
          )}
          <div className="relative px-5 py-12 tab:px-10 laptop:px-12 laptop:pb-32 desktop:py-[120px]">
            {title && (
              <h2 className="mb-8 text-center font-semibold text-main_text mp-h2 tab:mb-12">
                {title}
              </h2>
            )}

            <ModelCardsGrid cards={cards} includeAnimation={includeAnimation} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ModelCardsBlock
