import { Container, Head, Layout, Quote, Title } from 'components'
import Button from 'components/Button'
import Cta from 'components/Cta'
import Seo from 'components/Seo'
import { Navigation_V2, Sponsorship } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'

export interface SponsorshipTemplate {
  preview?: boolean
  loading?: boolean
  content: Sponsorship
  navigation: Navigation_V2
}
const styles = {
  headingContainer:
    'flex gap-[41px] mt-[80px] mb-[50px] desktop:mb-[82px] items-center flex-col desktop:flex-row',
  textContainer: 'w-full desktop:w-1/2',
  sponsorContainer: 'w-full desktop:w-1/2 hidden desktop:block',
  sponsorContentContainer: 'mt-[32px]',
  title: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[32px]',
  description: 'whitespace-pre-line mobile_TitleSmall_Regular tab:title_small_regular',
  currentlySupporting: 'main_text_big_semibold mb-[32px]',
  sponsorCard: 'shadow-lg rounded-md flex justify-center items-center px-[24px] py-[24px]',
  sponsorImageContainer:
    'flex gap-[0px] desktop:gap-[134px] mt-[40px]  desktop:mt-[82px] ml-[0] desktop:ml-[90px] items-center flex-col desktop:flex-row ',
  sponsorLogo: 'w-1/2',
  sponsorDetails: ' ',
  parentContainer: 'overflow-x-hidden',
  teamContainer:
    'w-100%  bg-background_light_blue relative left-0 -mx-[calc(50vw-50%)] overflow-x-hidden ',

  teamWrapper:
    'max-w-[1094px] mx-auto py-[30px] desktop:py-[52px] px-[20px] tab:px-[50px] desktop:px-[100px] large:px-px',
  teamTitle:
    'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[26px] desktop:mb-[52px] text-center large:text-left',
  teamMemberContainer: 'flex gap-[64px] justify-center large:justify-start flex-wrap',
  teamMemberCard: 'w-[320px]',
  memberImage: 'w-full h-auto rounded-[10px]',
  memberTitle: 'title_small_bold',
  memberLocation: 'mt-[8px]',
  memberButtonContainer: 'flex gap-[12px] text-dark_blue mt-[32px]',
  keyFiguresContainer:
    'flex mt-[80px] desktop:mt-[144px] mb-[80px] max-mobile:gap-y-[40px] gap-y-[80px] justify-around flex-wrap',
  keyFigureCard: 'flex items-center flex-col w-full max-w-[185px] gap-[18px]',
  keyFigureIcon:
    'w-[125px] h-[125px] max-w-full rounded-[32px] bg-[#e8580d26] flex justify-center items-center',
  figureTitle: 'title_small_bold',
  figureLead: 'title_small_regular',
  videoSection:
    'flex items-center gap-[40px] my-[40px] desktop:my-[80px] desktop:my-[144px] flex-col desktop:flex-row',
  videoTextContainer: 'w-full desktop:w-1/2 ',
  videoTitle:
    'max-mobile:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[24px] desktop:mb-[32px]',
  videoDescription:
    'max-tab:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular',
  quoteContainer: 'desktop:w-[706px] mx-auto my-[40px] tab:my-[80px] desktop:my-[144px]',
  sponsorTitle:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold mb-[32px] text-center desktop:text-left',
  sponsorDescription:
    'max-mobile:mobile_main_text_big_regular max-desktop:tab_main_text_big_regular main_text_big_regular ',
  video: 'aspect-w-16 aspect-h-[399px] w-full',
}

const getYouTubeVideoId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

const SponsorshipPageTemplate: React.FC<SponsorshipTemplate> = ({
  navigation,
  content,
  preview,
  loading,
}) => {
  const { title, description, sponsors, careerCta, ctaPanel, seo } = content

  return (
    <>
      <Seo seo={seo} />
      <Head content={content} navigation={navigation} />

      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <Title>Loading…</Title>
          ) : (
            <>
              <section className={styles.headingContainer}>
                <div className={styles.textContainer}>
                  <h1 className={styles.title}>{title}</h1>
                  <p className={styles.description}>{description}</p>
                </div>
                <div className={styles.sponsorContainer}>
                  <h2 className={styles.currentlySupporting}>Currently Supporting</h2>
                  <div className="flex gap-[21px]">
                    {sponsors.map((sponsor, _i) => (
                      <div key={_i} className={styles.sponsorCard}>
                        <Image
                          src={sponsor.logoUrl}
                          width="197"
                          height="180"
                          alt={sponsor.logoAlt || 'Sponsor Logo'}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {sponsors.map((sponsor, _i) => (
                <section
                  key={_i}
                  className={` ${_i === 1 ? 'mt-[70px] laptop:mt-[140px]' : 'mt-[32px]'} mb-[50px] desktop:mb-[80px]`}
                >
                  <Image
                    src={sponsor.imageUrl}
                    width="1312"
                    height="702"
                    alt={sponsor.imageAlt || 'Sponsor Image'}
                    className="rounded-[10px]"
                  />
                  <div className={styles.sponsorImageContainer}>
                    <Image
                      src={sponsor.logoUrl}
                      width="0"
                      height="0"
                      sizes="100vw"
                      className="h-[144px] w-[250px] desktop:h-[284px] desktop:w-[452px]"
                      alt={sponsor.logoAlt || 'Sponsor Logo'}
                    />
                    <div className={styles.sponsorDetails}>
                      <h2 className={styles.sponsorTitle}>{sponsor.title}</h2>
                      <p className={styles.sponsorDescription}>{sponsor.description}</p>
                      {sponsor.button && (
                        <div className={styles.memberButtonContainer}>
                          <Button
                            text={sponsor?.button?.text?.customText}
                            link={sponsor?.button?.link}
                            variant="investor"
                            isExternal={true}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  {sponsor.optional && (
                    <>
                      <div className={styles.keyFiguresContainer}>
                        {sponsor.optional.keyFigures?.map((figure, index) => (
                          <div key={index} className={styles.keyFigureCard}>
                            <span className={styles.keyFigureIcon}>
                              <Image
                                src={`/logo/${figure.svgName}.svg`.toLowerCase()}
                                width={84}
                                height={78}
                                alt={figure.svgName}
                              />
                            </span>
                            <div className="flex flex-col items-center justify-center gap-[10px]">
                              <p className={styles.figureTitle}>{figure.title}</p>
                              <p className={styles.figureLead}>{figure.lead}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className={styles.videoSection}>
                        <div className={styles.videoTextContainer}>
                          <h2 className={styles.videoTitle}>
                            {sponsor.optional.videoPanel.videoText.title}
                          </h2>
                          <p className={styles.videoDescription}>
                            {sponsor.optional.videoPanel.videoText.text}
                          </p>
                        </div>
                        <div className={styles.videoTextContainer}>
                          {sponsor.optional?.videoPanel?.video && (
                            <div className={styles.video}>
                              <iframe
                                src={`https://www.youtube.com/embed/${getYouTubeVideoId(sponsor.optional.videoPanel.video)}`}
                                title="YouTube video player"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="h-[399px] w-full rounded-[10px]"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                  {sponsor.quote && Object.keys(sponsor.quote).length > 0 && (
                    <div className={styles.quoteContainer}>
                      <Quote {...sponsor.quote} />
                    </div>
                  )}
                  {sponsor.optional?.teamZalaris && (
                    <div className={styles.teamContainer}>
                      <div className={styles.teamWrapper}>
                        <h2 className={styles.teamTitle}>
                          {sponsor.optional.teamZalaris.teamZalarisTitle}
                        </h2>
                        <div>
                          <div className={styles.teamMemberContainer}>
                            {sponsor.optional.teamZalaris.team.map((member, idx) => (
                              <div key={idx} className={styles.teamMemberCard}>
                                <Image
                                  src={member.imageUrl}
                                  width="0"
                                  height="0"
                                  sizes="100vw"
                                  className={styles.memberImage}
                                  alt={member.alt || 'Team Member Image'}
                                />
                                <div className="mt-[16px]">
                                  <p className={styles.memberTitle}>{member.title}</p>
                                  <p className={styles.memberLocation}>{member.location}</p>
                                  {member.button && member.button.link && (
                                    <Link
                                      className={styles.memberButtonContainer}
                                      href={member?.button?.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {member?.button?.text?.customText}
                                      <Image
                                        src="/icons/link.svg"
                                        alt="Download"
                                        width="12"
                                        height="12"
                                      />
                                    </Link>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </section>
              ))}
              <div className="mt-[-50px]">
                {ctaPanel?.showCTA && (
                  <>
                    {' '}
                    <Cta {...ctaPanel} />{' '}
                  </>
                )}
              </div>
            </>
          )}
        </Container>
      </Layout>
    </>
  )
}
export default SponsorshipPageTemplate
