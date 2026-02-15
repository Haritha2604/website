import { Wysiwyg } from 'components'
import { Container, Layout } from 'components'
import type { Navigation_V2, ThankYouforfeedbackType } from 'lib/types'
import Image from 'next/image'
import { useRouter } from 'next/router'

interface ThankYouFeedTemplateProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: ThankYouforfeedbackType
}

const TextColorThankyou = 'text-[#575756]'

const styles = {
  container: 'w-full desktop:w-[50%] custom-portable-text',
  title: `max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-8 ${TextColorThankyou}`,
  subtitle: `mobile_Ingress laptop:ingress mb-8 ${TextColorThankyou}`,
  referenceId: `max-tab:mobile_Text_Semibold max-desktop:tab_text_semibold text-sm text-gray-600 mb-8 ${TextColorThankyou}`,
  contentContainer: `mobile_Ingress laptop:ingress ${TextColorThankyou}`,
}

export default function ThankYouForFeedback(props: ThankYouFeedTemplateProps) {
  const { preview, navigation, loading, content } = props
  const { title, subtitle, description, image, alt } = content || {}
  const router = useRouter()
  const { submissionGuid } = router.query

  return (
    <>
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h5>Loading…</h5>
          ) : (
            <div className="flex flex-col-reverse gap-[25px] desktop:flex-row desktop:gap-[40px]">
              <div className={styles.container}>
                <h1 className={styles.title}>{title}</h1>
                {subtitle && <h2 className={styles.subtitle}>{subtitle}</h2>}
                {submissionGuid && (
                  <p className={styles.referenceId}>Reference ID: {submissionGuid}</p>
                )}
                <Wysiwyg content={description as any} />
              </div>
              <Image
                src={image || ''}
                width={0}
                height={0}
                sizes="100vw"
                className="h-auto w-full rounded-[10px] desktop:h-[416px] desktop:w-1/2"
                alt={alt || 'Thank You Image'}
              />
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
