import VideoPanel from 'components/VideoPanel'
import type { VideoPanelBlockType } from 'lib/types'

interface Props {
  block: VideoPanelBlockType
}

const VideoPanelBlock = ({ block }: Props) => {
  if (!block) return null

  const { anchorId, className, ...panel } = block

  return (
    <section
      id={anchorId || undefined}
      className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className].filter(Boolean).join(' ')}
    >
      <div className="mp-container">
        <VideoPanel panel={panel} />
      </div>
    </section>
  )
}

export default VideoPanelBlock
