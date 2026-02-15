import { Wysiwyg } from 'components'
import { Container, Layout } from 'components'
import type { Navigation_V2, YourOpinonMattersType } from 'lib/types'
import Image from 'next/image'
import { useRouter } from 'next/router'
import HubSpotForm from '@/components/HubspotForm/HubSpotForm'
interface YouropinionpageTemplateProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: YourOpinonMattersType
}

const TextColor = 'text-[#575756]'

const styles = {
  container: 'w-full desktop:w-full custom-portable-text',
  title: `text-4xl font-bold mb-4 ${TextColor}`,
  subtitle: `text-lg laptop:text-xl font-medium mb-6 ${TextColor}`,
  referenceId: `text-sm text-gray-500 mb-6`,
  contentContainer: `prose max-w-none ${TextColor}`,
}

export default function Youropinionpage(props: YouropinionpageTemplateProps) {
  const { preview, navigation, loading, content } = props
  const { title, subtitle, description, image, alt, hubspotformid } = content || {}
  const router = useRouter()
  const { submissionGuid } = router.query

  return (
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
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                <Wysiwyg content={description as any} />
                {/* <div className="mt-6">
                                    <Image
                                        src={image || ''}
                                        width={500}
                                        height={500}
                                        className="h-auto w-full rounded-[10px]"
                                        alt={alt || 'Thank You Image'}
                                    />
                                </div> */}
                <div className="custom-feedback-form rounded-lg border border-gray-100 shadow-lg">
                  <HubSpotForm formId={hubspotformid} />
                </div>
              </div>

              {/* Right Form */}
              {/* <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100 custom-feedback-form">
                                <HubSpotForm formId={hubspotformid} />
                            </div> */}
            </div>
          </>
        )}
      </Container>
    </Layout>
  )
}
