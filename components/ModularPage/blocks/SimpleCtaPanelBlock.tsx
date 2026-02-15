import SimpleCtaPanel from 'components/SimpleCtaPanel'
import type { SimpleCtaPanelBlockType } from 'lib/types'

interface Props {
  block: SimpleCtaPanelBlockType
}

const SimpleCtaPanelBlock = ({ block }: Props) => {
  if (!block) return null

  const { anchorId, className, ...panel } = block

  return (
    <section id={anchorId || undefined} className={['px-4', className].filter(Boolean).join(' ')}>
      <div className="mp-container">
        <SimpleCtaPanel panel={panel} />
      </div>
    </section>
  )
}

export default SimpleCtaPanelBlock
