import { useState } from 'react'

interface VideoPanelProps {
  panel?: {
    background?: string
    title?: string
    description?: string
    videoUrl?: string
    caption?: string
    rippleOnHover?: boolean
    thumbnail?: string
  }
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  return match ? match[1] : null
}

export default function VideoPanel({ panel }: VideoPanelProps) {
  const [showPlayBadge, setShowPlayBadge] = useState(true)

  if (!panel || !panel.videoUrl) return null

  const { title, description, videoUrl, caption, rippleOnHover = true, background } = panel

  const ytId = getYouTubeId(videoUrl)
  const vimeoId = videoUrl.match(/vimeo\.com\/(\d+)/)?.[1]
  const isMp4 = /\.mp4($|\?)/.test(videoUrl)
  const hasBackground = Boolean(background)

  const handleActivate = () => setShowPlayBadge(false)

  const renderEmbed = () => {
    if (ytId) {
      return (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${ytId}`}
          title={title || 'Video'}
          frameBorder={0}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )
    }

    if (vimeoId) {
      return (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://player.vimeo.com/video/${vimeoId}`}
          title={title || 'Video'}
          frameBorder={0}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )
    }

    if (isMp4) {
      return (
        <video
          className="absolute inset-0 h-full w-full"
          controls
          playsInline
          onPlay={handleActivate}
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
      )
    }

    return (
      <a
        href={videoUrl}
        target="_blank"
        rel="noreferrer"
        className="absolute inset-0 grid place-items-center text-orange underline"
      >
        Open video
      </a>
    )
  }

  return (
    <div className="grid grid-cols-12">
      <div className="col-span-12 desktop:col-span-10 desktop:col-start-2">
        <div
          className={`relative w-full overflow-hidden ${
            hasBackground ? 'bg-transparent' : 'bg-white'
          }`}
          style={hasBackground ? { background } : undefined}
        >
          <div className="relative py-8 tab:py-10 desktop:py-0">
            {title && (
              <div className="mb-4 flex flex-col items-center gap-3 text-center">
                <h2 className="leading-tight text-main_text mp-h2">{title}</h2>
              </div>
            )}

            {description && (
              <p className="mx-auto mb-8 max-w-[510px] text-center leading-relaxed text-grey_2 mp-body wide:mb-[48px]">
                {description}
              </p>
            )}

            <div
              className="relative mx-auto overflow-hidden rounded-[20px] border border-slate-100 bg-slate-900/60"
              onClick={handleActivate}
            >
              <div className="relative aspect-[16/9]">{renderEmbed()}</div>
            </div>

            {caption && <p className="mt-4 text-center text-sm text-slate-500">{caption}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
