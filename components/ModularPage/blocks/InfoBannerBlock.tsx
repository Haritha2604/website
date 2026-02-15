import type { InfoBannerBlockType } from 'lib/types'
interface Props {
  block: InfoBannerBlockType
}

const themeStyles = {
  dark: {
    container: 'bg-darkest_blue text-white border border-white/10 shadow-lg',
    subtext: 'text-white/80',
  },
  light: {
    container: 'bg-[#E5F2FF] text-darkest_blue border border-slate-200 shadow-sm',
    subtext: 'text-dark_blue',
  },
} as const

const InfoBannerBlock = ({ block }: Props) => {
  if (!block) return null

  const { anchorId, theme = 'dark', text, subtext, background, className } = block
  const styles = themeStyles[theme] || themeStyles.dark

  if (!text && !subtext) return null

  return (
    <section
      id={anchorId || undefined}
      className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className].filter(Boolean).join(' ')}
      style={background ? { backgroundColor: background } : undefined}
    >
      <div
        className={`mp-container text-center ${styles.container}`}
        style={background ? { backgroundColor: background } : undefined}
      >
        {text ? (
          <h3
            className={`mx-auto max-w-3xl mp-h3-semi ${
              theme === 'dark' ? 'text-white' : 'text-darkest_blue'
            }`}
          >
            {text}
          </h3>
        ) : null}
        {subtext ? (
          <p className={`mt-4 font-semibold mp-body ${styles.subtext}`}>{subtext}</p>
        ) : null}
      </div>
    </section>
  )
}

export default InfoBannerBlock
