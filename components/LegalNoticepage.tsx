import { Wysiwyg } from 'components'
import { Container, Layout } from 'components'
import type { legalnoticeType, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import { useRouter } from 'next/router'

import Seo from './Seo'
interface legalnoticeTemplateProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: legalnoticeType
}

const TextColor = 'text-[#575756]'

const styles = {
  container: 'w-full desktop:w-full custom-portable-text',
  title: `text-4xl font-bold mb-4 ${TextColor}`,
  subtitle: `text-lg laptop:text-xl font-medium mb-6 ${TextColor}`,
  referenceId: `text-sm text-gray-500 mb-6`,
  contentContainer: `prose max-w-none ${TextColor}`,
}

export default function LegalNoticepage(props: legalnoticeTemplateProps) {
  const { preview, navigation, loading, content } = props
  const { title, description, image, alt } = content || {}
  const router = useRouter()
  const { submissionGuid } = router.query

  return (
    <>
      <Seo seo={content.seo} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h5>Loading…</h5>
          ) : (
            <>
              {/* Optional Reference ID */}
              {submissionGuid && (
                <div className={`${styles.referenceId} text-center`}>
                  <span className="inline-block rounded-full bg-green-100 px-3 py-1 text-green-800">
                    Reference ID: {submissionGuid}
                  </span>
                </div>
              )}

              {/* Content and Form Side by Side */}
              <div className="grid grid-cols-1 items-start gap-10 desktop:grid-cols-2">
                {/* Left Content */}
                {/* Top Hero Section */}
                <div className="mb-10 rounded-lg text-left shadow-sm">
                  <h1 className={styles.title}>{title}</h1>
                  <Wysiwyg content={description as any} />
                </div>
                {/* <div className="mt-6">
                                    <Image
                                        src={image || ''}
                                        width={500}
                                        height={500}
                                        className="h-auto w-full rounded-[10px]"
                                        alt={alt || 'Thank You Image'}
                                    />
                                </div> */}
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
