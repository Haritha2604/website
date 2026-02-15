import { PortableTextBlock } from '@portabletext/react'
import blocksToText from 'utils/blocksToText'

import { Accordion, Item } from './Accordion'
import Wysiwyg from './Wysiwyg'

type QuestionContent = PortableTextBlock | PortableTextBlock[] | string | null

interface QuestionItem {
  title?: string
  content?: QuestionContent
}

interface FaqSectionProps {
  data?: {
    topTitle?: string
    questionsItems?: QuestionItem[]
  }
}

/** Convert WYSIWYG/PortableText content to plain text for JSON-LD */
const toPlainText = (value?: QuestionContent) => {
  if (!value) return ''

  const rawText =
    typeof value === 'string'
      ? value
      : blocksToText((Array.isArray(value) ? value : [value]) as any)

  return rawText
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

const FaqSection: React.FC<FaqSectionProps> = ({ data }) => {
  const faqItems = data?.questionsItems?.filter((item) => item?.title && item?.content) || []

  const faqJsonLd =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: toPlainText(item.title),
            acceptedAnswer: {
              '@type': 'Answer',
              text: toPlainText(item.content),
            },
          })),
        }
      : null

  return (
    <>
      {faqJsonLd && <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>}
      {data?.topTitle && (
        <h3 className="max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[8px] desktop:mb-[25px]">
          {data.topTitle}
        </h3>
      )}
      <Accordion>
        {faqItems.map((item, index) => (
          <Item
            key={index}
            title={item.title || ''}
            style=" py-[16px] desktop:py-[35px] border-b-2 "
          >
            <div className="pl-[20px] pr-[50px]">
              <Wysiwyg content={item.content as any} />
            </div>
          </Item>
        ))}
      </Accordion>
    </>
  )
}

export default FaqSection
