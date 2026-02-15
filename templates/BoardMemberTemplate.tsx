import { Container, Layout, Wysiwyg } from 'components'
import { Navigation_V2, Person } from 'lib/types'
import Image from 'next/image'
import Seo from '@/components/Seo'
interface BoardMemberTemplateProps {
  person: Person
  navigation: Navigation_V2
  draftMode?: boolean
  teamType?: string
  seo?: any
}

const styles = {
  container: '',
  textContent: 'relative w-full desktop:w-[1040px] mb-[80px]',
  name: 'max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-[16px]  desktop:text-left text-center',
  position: 'footer_title_big desktop:text-left text-center mb-[12px]',
  phone:
    'text-dark_blue max-mobile:tab_main_text_medium_regular main_text_medium_regular desktop:text-left text-center block mb-[6px]',
  email:
    'text-dark_blue max-mobile:tab_main_text_medium_regular main_text_medium_regular desktop:text-left text-center mb-[16px] block',
  imageText: 'flex flex-col desktop:flex-row gap-[40px] mt-[40px]',
  description: 'w-full desktop:w-[70%]',
  ingress: 'desktop:ingress mobile_Ingress mb-[24px] ',
  image: 'w-full desktop:w-[30%] h-full object-cover rounded-[10px]',
}

export default function BoardMemberTemplate({
  person,
  navigation,
  draftMode,
  teamType,
}: BoardMemberTemplateProps) {
  const {
    firstName,
    middleName,
    lastName,
    position,
    email,
    phone,
    content,
    ingress,
    pictureUrl,
    pictureAlt,
  } = person

  const fullName = [firstName, middleName, lastName].filter(Boolean).join(' ')

  return (
    <>
      <Seo seo={person.seo} />
      <Layout preview={draftMode} loading={false} navigation={navigation}>
        <Container
          navigationTitle={
            teamType === 'management-team'
              ? 'Back to Management Team'
              : teamType === 'board-of-directors'
                ? 'Back to Board of Directors'
                : 'Back to team'
          }
          link={`/about/investors/corporate-governance/${teamType}`}
          showBottomArrow={false}
        >
          <div className={styles.container}>
            <div className={styles.textContent}>
              <h1 className={styles.name}>{fullName}</h1>
              <h2 className={styles.position}>{position}</h2>

              <div>
                {phone && (
                  <a href={`tel:${phone}`} className={styles.phone}>
                    {phone}
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className={styles.email}>
                    Send e-mail
                  </a>
                )}
              </div>
              <div className={styles.imageText}>
                <div className={styles.description}>
                  {ingress && <h4 className={styles.ingress}>{ingress}</h4>}

                  {content && <Wysiwyg content={content as any} />}
                </div>

                {pictureUrl && (
                  <Image
                    src={pictureUrl}
                    width={0}
                    height={0}
                    alt={pictureAlt || `${fullName} - ${position}`}
                    sizes="100vw"
                    className={styles.image}
                    priority
                  />
                )}
              </div>
            </div>
          </div>
        </Container>
      </Layout>
    </>
  )
}
