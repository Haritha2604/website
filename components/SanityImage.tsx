import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { getSanityImageConfig } from 'lib/sanity.client'
import Image, { type ImageProps } from 'next/image'
import { useNextSanityImage } from 'next-sanity-image'

interface Props extends Partial<ImageProps> {
  asset: SanityImageSource
  caption?: string
  showCaption?: boolean
}

export default function SanityImage(props: Props) {
  const { asset, caption, showCaption = true, alt, ...rest } = props
  const imageProps = useNextSanityImage(getSanityImageConfig(), asset)

  if (!imageProps) return null

  const resolvedAlt =
    alt ??
    // If the source has alt text stored, prefer that
    (typeof (asset as any)?.alt === 'string' ? (asset as any).alt : null) ??
    'Sanity Image'

  // Build final props for next/image. Provide sensible defaults but allow callers to override.
  const finalImageProps: Partial<ImageProps> = {
    ...imageProps,
    alt: resolvedAlt,
    loading: (rest.loading as ImageProps['loading']) ?? 'eager',
    // priority: (rest.priority as boolean) ?? true,
    className: (rest.className as string) ?? 'w-full h-auto',
    ...rest,
  }

  if (finalImageProps.fill) {
    delete finalImageProps.width
    delete finalImageProps.height
  }

  return (
    <>
      <Image {...(finalImageProps as ImageProps)} />
      {showCaption && caption && (
        <figcaption className="mt-2 text-center text-sm italic text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </>
  )
}
