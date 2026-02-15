import { type HeroProps, MediaType } from 'lib/types'

import SanityImage from './SanityImage'

export default function Hero(props: HeroProps) {
  const { showHero, hero_title, media } = props
  const cleanMediaType = media.mediaType.replace(/[^a-zA-Z0-9]/g, '')

  const videoHtml = media && media.videoUrl && (
    <video className="h-auto w-full" autoPlay loop muted playsInline>
      <source src={media.videoUrl} type="video/mp4" />
    </video>
  )

  return (
    <div className={showHero ? 'sm:mx-0 relative' : 'hidden'}>
      {media.mediaType === MediaType.Video && videoHtml}
      {cleanMediaType === MediaType.Image && <SanityImage asset={media.image} alt="heroImage" />}
      <h1
        className={
          media && media.mediaType !== MediaType.None
            ? 'absolute bottom-24 ml-12 text-9xl'
            : 'ml-12 text-9xl'
        }
      >
        {hero_title}
      </h1>
    </div>
  )
}
