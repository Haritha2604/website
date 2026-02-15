import SanityImage from 'components/SanityImage'
import type { LogoPairBlockType } from 'lib/types'
import { width } from '@/components/OpenGraphImage'

interface Props {
  block: LogoPairBlockType
}

const LogoPairBlock = ({ block }: Props) => {
  if (!block?.logos?.length) return null

  const { anchorId, background, logos, className } = block

  return (
    <section
      id={anchorId || undefined}
      className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className].filter(Boolean).join(' ')}
      style={background ? { backgroundColor: background } : undefined}
    >
      <div className="mp-container">
        <div className="flex flex-col items-center justify-center gap-8 laptop:flex-row">
          {logos.map((logo) => (
            <div
              key={logo._key}
              className="flex items-center justify-center"
              style={{ width: '200px' }}
            >
              {logo.image ? (
                <SanityImage
                  asset={logo.image}
                  showCaption={false}
                  alt={logo.alt || 'Partner logo'}
                  className="w-auto"
                />
              ) : (
                <div className="h-24 w-48 rounded bg-slate-100" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoPairBlock
