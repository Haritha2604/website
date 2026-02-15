import { getImageDimensions } from '@sanity/asset-utils'
import type { SanityImageCrop, SanityImageHotspot } from '@sanity/image-url/lib/types/types'
import { getSanityImageConfig } from 'lib/sanity.client'
import Image from 'next/image'
import { useNextSanityImage } from 'next-sanity-image'

interface Props {
  asset: {
    _ref: string
  }
  crop?: SanityImageCrop
  hotspot?: SanityImageHotspot
  alt?: string
  caption?: string
  showCaption?: boolean
}

export default function ImageURL(props: Props) {
  const { asset, alt, caption, showCaption = true, crop } = props

  const imageRef = props?.asset?._ref
  const { width, height } = getImageDimensions(imageRef)

  // Use optional chaining operator to safely access crop properties
  const croppedWidth = Math.floor(width * (1 - ((crop?.right ?? 0) + (crop?.left ?? 0))))
  const croppedHeight = Math.floor(height * (1 - ((crop?.top ?? 0) + (crop?.bottom ?? 0))))
  const left = Math.floor(width * (crop?.left ?? 0))
  const top = Math.floor(height * (crop?.top ?? 0))

  const myCustomImageBuilder = (imageUrlBuilder: any): any => {
    return imageUrlBuilder.rect(left, top, croppedWidth, croppedHeight)
  }

  let imageProps
  if (crop) {
    imageProps = useNextSanityImage(getSanityImageConfig(), asset, {
      imageBuilder: myCustomImageBuilder,
    })
  } else {
    imageProps = useNextSanityImage(getSanityImageConfig(), asset, {})
  }

  if (!imageProps) return null

  return (
    <figure>
      <Image className="h-auto object-cover large:h-[310px]" {...imageProps} alt={alt || ''} />
      {showCaption && caption && (
        <figcaption className="mt-2 text-center text-sm italic text-gray-500 dark:text-gray-400">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
