import { PortableTextBlock } from '@portabletext/react'

interface BlogContent {
  mainContent?: PortableTextBlock | PortableTextBlock[]
  textContent?: string
  characterCount?: number
  description?: string
}

interface Props {
  blog: BlogContent
}

const ReadingTime = (
  content: BlogContent['mainContent'] | string | number,
  characterCount?: number,
): string => {
  let wordCount: number

  // If we have a character count (from server), use that
  if (typeof content === 'number' || characterCount) {
    const charCount = typeof content === 'number' ? content : characterCount!
    // Estimate: average word length is 5 characters + 1 space = 6 characters per word
    wordCount = Math.round(charCount / 6)
  } else if (typeof content === 'string') {
    // If it's a string, count words directly
    wordCount = content.split(/\s+/).filter((word) => word).length
  } else if (content) {
    // Original logic for rich text content
    const textContent = Array.isArray(content)
      ? content.map((block) => block.children?.map((child) => child.text).join(' ') ?? '').join(' ')
      : (content.children?.map((child) => child.text).join(' ') ?? '')
    wordCount = textContent.split(/\s+/).filter((word) => word).length
  } else {
    return '2 min read' // Default fallback
  }

  // Calculate reading time (average speed: 200 WPM)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  return `${readingTime} min read`
}

export default ReadingTime
