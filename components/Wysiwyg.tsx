import { PortableText, type PortableTextReactComponents } from '@portabletext/react'
import { isExternalUrl } from 'lib/externalUrl'
import Image from 'next/image'
import Link from 'next/link'
import React, { useMemo, useState } from 'react'
import { PortableTextBlock } from 'sanity'
import TableInput from 'schemas/fields/editor/TableInput'

import styles from './PostBody.module.css'
import SanityImage from './SanityImage'
import SimpleCtaPanel from './SimpleCtaPanel'

export const generateId = (text: string) =>
  text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '')

const extractText = (children: React.ReactNode): string => {
  if (typeof children === 'string') return children
  if (Array.isArray(children) && typeof children[0] === 'string') return children[0]
  return 'heading'
}

const getYouTubeVideoId = (url?: string): string | null => {
  if (!url) return null
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
  return match?.[1] ?? null
}

const YouTubeEmbed = ({ url }: { url?: string }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const videoId = useMemo(() => getYouTubeVideoId(url), [url])
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}?autoplay=1&allow="autoplay; encrypted-media"`
    : url
  const thumbnailUrl = videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : undefined

  if (!embedUrl) return null

  return (
    <div className="relative my-4 aspect-video w-full overflow-hidden rounded-md bg-gray-100">
      {!isLoaded && thumbnailUrl ? (
        <button
          type="button"
          className="absolute inset-0 flex h-full w-full items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url(${thumbnailUrl})` }}
          onClick={() => setIsLoaded(true)}
          aria-label="Load YouTube video"
        >
          <span className="flex h-14 w-20 items-center justify-center rounded-xl bg-red-600 shadow-lg">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 5.5L19 12L8 18.5V5.5Z" fill="white" />
            </svg>
          </span>
        </button>
      ) : (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={embedUrl}
          title="YouTube video player"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  )
}

const portableTextComponents: Partial<PortableTextReactComponents> = {
  types: {
    image: ({ value }) => {
      const image = (
        <div className="mb-[28px] mt-[28px]">
          <SanityImage {...value} loading="lazy" fetchPriority="low" />
        </div>
      )

      if (value.link) {
        const isExternal = isExternalUrl(value.link)
        const linkProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}

        return isExternal ? (
          <a href={value.link} {...linkProps}>
            {image}
          </a>
        ) : (
          <Link href={value.link} {...linkProps}>
            {image}
          </Link>
        )
      }

      return image
    },
    youtube: ({ value }) => {
      return <YouTubeEmbed url={value?.url} />
    },
    grid: ({ value }) => (
      <div
        className="mt-[50px] grid"
        style={{
          gridTemplateColumns: `repeat(${value.columns || 2}, minmax(0px, 1fr))`,
          columnGap: `${value.gap?.horizontal_Gap}px`,
          rowGap: `${value.gap?.vertical_Gap}px`,
        }}
      >
        {value.items.map((item: any, index: number) => (
          <div key={index}>
            <SanityImage {...item.image} priority={true} />
          </div>
        ))}
      </div>
    ),
    table: ({ value }) => (
      <div className="my-[40px] overflow-x-auto">
        <TableInput data={value} />
      </div>
    ),
    htmlTag: ({ value }) => {
      const html = value?.html
      if (!html) return null
      return (
        <>
          <span dangerouslySetInnerHTML={{ __html: html }} />
        </>
      )
    },
    quote: ({ value }) => {
      const { text } = value
      if (!text) return null

      return (
        <div className="mx-auto max-w-[706px]">
          <div className="my-[40px] flex items-start gap-[20px]">
            <Image
              className="flex-shrink-0"
              src="/icons/quote.svg"
              alt="Quote icon"
              width={40}
              height={40}
              loading="lazy"
            />
            <blockquote className="desktop:title_medium_bold tab:tab_title_medium_bold mobile_TitleMedium_Semibold text-center text-[#004F9E] desktop:text-left">
              {text}
            </blockquote>
          </div>
        </div>
      )
    },
    testimonial: ({ value }) => {
      const { quote, author, role } = value || {}
      if (!quote) return null

      return (
        <figure className="relative my-8 rounded-2xl bg-background_light_blue p-6 laptop:p-8">
          <div className="">
            <span className="double-quotes absolute -top-[15px] text-orange" aria-hidden="true">
              <svg
                width="37"
                height="28"
                viewBox="0 0 37 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M36.6 18.7C36.6 21.7 35.9667 23.9 34.7 25.3C33.4333 26.7 31.3 27.4 28.3 27.4C25.1 27.4 22.9 26.7 21.7 25.3C20.5667 23.9 20 21.7 20 18.7V17.9C20 14.5 20.1 11.6667 20.3 9.4C20.5 7.06666 21.0667 5.23333 22 3.9C22.9333 2.5 24.3333 1.5 26.2 0.900002C28.1333 0.300001 30.8 0 34.2 0V4.8H33.4C30.6 4.8 28.5667 5.16666 27.3 5.9C26.1 6.63333 25.4667 8.13333 25.4 10.4C26.2 10.2 27.1667 10.1 28.3 10.1C31.3 10.1 33.4333 10.8 34.7 12.2C35.9667 13.5333 36.6 15.7 36.6 18.7ZM16.6 18.7C16.6 21.7 15.9667 23.9 14.7 25.3C13.4333 26.7 11.3 27.4 8.3 27.4C5.1 27.4 2.9 26.7 1.7 25.3C0.566667 23.9 0 21.7 0 18.7C0 15.1 0.1 12.1333 0.3 9.8C0.5 7.4 1.03333 5.46666 1.9 4C2.83333 2.53333 4.23333 1.5 6.1 0.900002C8.03333 0.300001 10.7333 0 14.2 0V4.8H13.4C10.6 4.8 8.56667 5.16666 7.3 5.9C6.1 6.63333 5.46667 8.13333 5.4 10.4C6.2 10.2 7.16667 10.1 8.3 10.1C11.3 10.1 13.4333 10.8 14.7 12.2C15.9667 13.5333 16.6 15.7 16.6 18.7Z"
                  fill="#E9580C"
                />
              </svg>
            </span>
            <div className="space-y-3">
              <blockquote className="main_text_big_semibold text-dark_blue">{quote}</blockquote>
              {(author || role) && (
                <figcaption className="main_text_title_small_semibold">
                  <span className="font-semibold">-- {author}</span>
                  {author && role ? ', ' : ''}
                  <span className="font-normal">{role}</span>
                </figcaption>
              )}
            </div>
          </div>
        </figure>
      )
    },
    simpleCtaPanel: ({ value }) => {
      if (!value) return null
      return (
        <div className="my-8">
          <SimpleCtaPanel panel={value} />
        </div>
      )
    },
  },
  marks: {
    link: ({ value, children }) => {
      const href = value?.href
      const isExternal = isExternalUrl(href)
      const openInNewTab = value?.blank || isExternal
      const linkProps = openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}

      return isExternal ? (
        <a href={href} {...linkProps} className="text-[#004F9E] hover:underline">
          {children}
        </a>
      ) : (
        <Link href={href || '/'} {...linkProps} className="text-[#004F9E] hover:underline">
          {children}
        </Link>
      )
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-5">{children}</ul> // Bullet points
    ),
    number: ({ children }) => (
      <ol className="list-decimal space-y-2 pl-5">{children}</ol> // Numbered list
    ),

    checkMark: ({ children }) => (
      <ul className="checkmark space-y-2">
        {React.Children.map(children, (child, index) => {
          if (React.isValidElement(child)) {
            return (
              <li
                key={index}
                style={{
                  background: 'url(/icons/bullet-check.svg) no-repeat left center',
                  backgroundSize: '20px',
                  backgroundPositionY: '0px',
                  paddingLeft: '32px',
                  paddingBottom: '18px',
                  fontFamily: 'proxima_nova_regular',
                  fontStyle: 'normal',
                  fontSize: '18px',
                  letterSpacing: '0.18px',
                  lineHeight: '23.4px',
                }}
              >
                {(child as any).props?.children || child}{' '}
              </li>
            )
          }
          return null
        })}
      </ul>
    ),
  },
  block: {
    ingress: ({ children }) => (
      <p className="mobile_Ingress desktop:ingress mb-[20px]">{children}</p>
    ),
    title: ({ children }) => (
      <h1 className="max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[20px]">
        {children}
      </h1>
    ),
    title_medium_bold: ({ children }) => (
      <h2 className="max-laptop:tab_title_medium_bold title_medium_bold mb-[20px]">{children}</h2>
    ),
    title_small_bold: ({ children }) => {
      const text = extractText(children)
      const id = generateId(text)
      return (
        <h3
          id={id}
          className="mobile_TitleSmall_Semibold tab:title_small_bold mb-[20px] scroll-mt-[140px]"
        >
          {children}
        </h3>
      )
    },
    heading_four: ({ children }) => (
      <h4 className="main_text_big_semibold mb-[16px]">{children}</h4>
    ),
    heading_five: ({ children }) => (
      <h5 className="main_text_title_small_semibold mb-[12px]">{children}</h5>
    ),
    heading_six: ({ children }) => <h6 className="main_text_medium mb-[12px]">{children}</h6>,

    main_text_big_regular: ({ children }) => (
      <p className="max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular desktop:main_text_big_regular mb-[20px]">
        {children}
      </p>
    ),
  },
}

interface PostBodyProps {
  content: PortableTextBlock
}

const PostBody = ({ content }: PostBodyProps) => {
  return (
    <div className={styles.portableText}>
      <PortableText value={content} components={portableTextComponents} />
    </div>
  )
}

export default PostBody
