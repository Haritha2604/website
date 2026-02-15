import { Button, Container, Layout, Title, Wysiwyg } from 'components'
import { DateComponent, TimeComponent } from 'components/Date'
import { WebinarTemplateProps } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { getSocialShareUrls } from 'utils/socialShare'
import HubSpotForm from '@/components/HubspotForm/HubSpotForm'
import usePageType from '@/hooks/usePageType'
import { useI18n } from '@/utils/i18n'

import Seo from '../Seo'
import WebinarCard from './downloadEvent'

const styles = {
  container: 'flex gap-[36px] desktop:gap-[72px] desktop:flex-row flex-col',
  leftColumn: 'desktop:w-[63%] w-[100%]',
  rightColumn:
    'desktop:sticky desktop:top-[130px] desktop:self-start z-[1] flex flex-col gap-[60px] desktop:w-[36%] w-[100%]',
  title: 'button_semibold text-dark_blue uppercase',
  titleMain: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[16px] mt-[24px]',
  timeDateContainer: 'flex flex-wrap gap-[30px] items-center mb-[24px] mt-[16px]',
  timeDateContent: 'flex gap-[12px] items-center justify-center',
  image: 'w-full h-auto object-cover rounded-[10px]',
  contentWrapper: 'flex mt-[20px] gap-[73px]',
  contentTitle:
    'max-tab:mobile_main_textLarge_semibold max-desktop:tab_main_text_big_semibold main_text_big_semibold mb-[18px] desktop:mb-[32px]',
  ingress: 'mb-[32px] mobile_Ingress tab:ingress',
  speakerSection: 'flex gap-[32px] mb-[40px] flex-col-reverse laptop:flex-row',
  speakerImage: 'w-full rounded-[10px]',
  speakerInfo: 'w-full laptop:w-[65%]',
  speakerTitle:
    'max-tab:mobile_TitleMedium_semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[12px]',
  jobTitle: 'main_text_title_small_semibold mb-[16px]',
  sidebarWebinars: 'flex flex-col gap-[32px]',
  sidebarTimeDate: 'flex gap-[12px] items-center',
  pastWebinar: 'flex flex-col gap-[12px]',
  socialMediaContainer: 'flex gap-[12px] mt-[26px]',
}

export default function WebinarLandingPageTemplate({
  preview,
  loading,
  page,
  navigation,
}: WebinarTemplateProps) {
  const { speakers, sidebarWebinars, seo } = page
  const { t } = useI18n()
  const { isManagedServices, isConsulting, isWhoWeServe, isCorporate } = usePageType()
  const basePath =
    isManagedServices || isWhoWeServe || isCorporate
      ? 'managed-services'
      : isConsulting
        ? 'consulting'
        : ''

  const router = useRouter()
  const canonicalUrl = `${process.env.NEXT_PUBLIC_BASE_URL}${router.asPath}`
  const { facebook: facebookShareUrl, linkedin: linkedInShareUrl } =
    getSocialShareUrls(canonicalUrl)

  return (
    <>
      <Seo seo={seo} />
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container
          navigationTitle={t('back_to_events_webinars')}
          link={`/${basePath}/resources/events-webinars`}
        >
          {preview && !page ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <div className={styles.container}>
                <div className={styles.leftColumn}>
                  <h1 className={styles.titleMain}>{page.title}</h1>
                  <div className={styles.timeDateContainer}>
                    {page.date_and_time && (
                      <p className={styles.timeDateContent}>
                        <Image
                          src="/icons/calender.svg"
                          width={30}
                          height={30}
                          alt="date and time"
                        />
                        {page.date_and_time}
                      </p>
                    )}

                    {page.duration && (
                      <p className={styles.timeDateContent}>
                        <Image src={'/icons/clock.svg'} width={30} height={30} alt="clock" />
                        {page.duration}
                      </p>
                    )}

                    {page.location && (
                      <p className={styles.timeDateContent}>
                        <Image src="/icons/location1.svg" width={30} height={30} alt="location" />
                        {page.location}
                      </p>
                    )}
                    {/* {page.date_and_time &&
                                            page.date_and_time !=
                                                '' && (
                                                <WebinarCard
                                                    webinar={page}
                                                />
                                            )} */}
                  </div>
                  <div className="featured-image mb-[32px]">
                    {page?.image && (
                      <Image
                        className={styles.image}
                        src={page.image}
                        width={1200}
                        height={450}
                        sizes="100vw"
                        alt={page?.alt || 'Webinar template Image'}
                      />
                    )}
                  </div>

                  <p className={styles.ingress}>{page.description}</p>

                  {page && (
                    <div className="mb-[52px]">
                      <div className={styles.contentWrapper}>
                        <div>
                          <Wysiwyg content={page.content as any} />
                        </div>
                      </div>
                      <div className={styles.socialMediaContainer}>
                        <Link href={linkedInShareUrl} target="_blank" rel="noopener noreferrer">
                          <Image
                            src="/logo/socialmedia_linkedIn.svg"
                            width={20}
                            height={20}
                            loading="lazy"
                            alt="Share on LinkedIn"
                          />
                        </Link>

                        <Link href={facebookShareUrl} target="_blank" rel="noopener noreferrer">
                          <Image
                            src="/logo/socialmedia_fb.svg"
                            width={20}
                            height={20}
                            loading="lazy"
                            alt="Share on Facebook"
                          />
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Speaker Information Section */}
                  {speakers && speakers.length > 0 && (
                    <div>
                      <h2 className={styles.contentTitle}>{t('speakers')}</h2>
                      {speakers.map((speaker) => (
                        <div key={speaker._id} className={styles.speakerSection}>
                          {/* Image container */}
                          <div className="mt-[10px] w-full laptop:w-[35%]">
                            <div className="h-auto w-full">
                              <Image
                                src={speaker.image!}
                                alt={speaker.alt || 'Webinar Template Speaker Image'}
                                width={400} // Increased size to reduce pixelation
                                height={400}
                                className={styles.speakerImage}
                                quality={90}
                                objectFit="cover"
                              />
                            </div>
                          </div>

                          {/* Content container */}
                          <div className={styles.speakerInfo}>
                            <div className="w-full">
                              <p className={styles.speakerTitle}>{speaker.title}</p>
                              <h6 className={styles.jobTitle}>{speaker.jobTitle}</h6>
                              <Wysiwyg content={speaker.content as any} />
                              {speaker?.button?.text?.customText && (
                                <Button
                                  text={speaker.button.text.customText}
                                  link={speaker.button.link}
                                  isExternal={true}
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sidebar Webinars hubspot form*/}

                <div className={styles.rightColumn}>
                  {page?.hubspotForm?.showForm && (
                    <HubSpotForm
                      title={page.hubspotForm.title}
                      description={page.hubspotForm.description}
                      formId={page.hubspotForm.formId}
                    />
                  )}
                </div>
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
