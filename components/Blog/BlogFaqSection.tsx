// components/Blog/BlogFaqSection.tsx
import { useEffect, useRef, useState } from 'react'
// import Head from 'next/head'

type FAQItem = {
  question?: string
  answer?: string
}

interface Props {
  items?: FAQItem[]
  title?: string
}

/** Strip basic HTML and collapse whitespace for JSON-LD safety */
const toPlainText = (s?: string) =>
  (s || '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/** Simple chevron that rotates when open */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-5 w-5 transition-transform duration-300 ease-out ${open ? 'rotate-180' : 'rotate-0'}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.17l3.71-2.94a.75.75 0 1 1 .94 1.16l-4.24 3.36a.75.75 0 0 1-.94 0L5.25 8.39a.75.75 0 0 1-.02-1.18z"
        clipRule="evenodd"
      />
    </svg>
  )
}

/** One accordion row with animated open/close */
function AccordionRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement | null>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight)
    } else {
      setHeight(0)
    }
  }, [isOpen, item.answer])

  return (
    <div className="bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        <span className="font-semibold text-main_text">{item.question}</span>
        <span className="ml-4 text-gray-500">
          <Chevron open={isOpen} />
        </span>
      </button>

      {/* underline only under the question row */}
      <div className="border-b border-gray-200" />

      {/* animated content */}
      <div
        className="overflow-hidden px-4 transition-[max-height,opacity,transform] duration-300 ease-out"
        style={{
          maxHeight: isOpen ? height : 0,
          opacity: isOpen ? 1 : 0,
          transform: `translateY(${isOpen ? '0' : '-4px'})`,
        }}
        aria-hidden={!isOpen}
      >
        <div ref={contentRef} className="bg-white py-3 text-main_text">
          <p>{item.answer}</p>
        </div>
      </div>
    </div>
  )
}

export default function BlogFaqSection({ items, title }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqItems = (items || []).filter((i) => i?.question && i?.answer)
  if (faqItems.length === 0) return null

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((i) => ({
      '@type': 'Question',
      name: toPlainText(i.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: toPlainText(i.answer),
      },
    })),
  }

  return (
    <>
      {/* JSON-LD for FAQ rich results (appears in View Source) */}
      {/* <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Head> */}

      <section className="mb-[80px] mt-[40px]">
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <h3 className="title_small_bold mb-[20px]">{title || 'FAQ'}</h3>

        <div className="flex flex-col gap-2 divide-y divide-transparent">
          {faqItems.map((item, idx) => (
            <AccordionRow
              key={idx}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </section>
    </>
  )
}
