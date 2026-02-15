import AnnouncementTemplate from 'components/AnnouncementTemplate'
import Seo from 'components/Seo'
import { GetDataFromCision } from 'lib/cision'
import { CisionAnnouncement, CisionAnnouncements } from 'lib/CisionTypes'
import { readToken } from 'lib/sanity.api'
import { getClient, getDetailedAnnouncementFromCision, getMenus } from 'lib/sanity.client'
import type { SharedTemplateProps } from 'lib/types'
import { GetServerSideProps } from 'next'

interface Query {
  [key: string]: string
}

interface AnnouncementPage extends SharedTemplateProps {
  currentAnnouncement: CisionAnnouncement
  announcements: CisionAnnouncements
}

const getLatestAnnouncements = (
  announcements: CisionAnnouncements,
  currentAnnouncement: CisionAnnouncement,
) => {
  const announcementsWithoutCurrent = announcements.Releases.filter(
    (announcement) => announcement.Id !== currentAnnouncement.Release.Id,
  )
  return announcementsWithoutCurrent.slice(0, 4)
}

const getPrimaryImageUrl = (images: any[]) => {
  if (images && images.length > 0) {
    return images[0].DownloadUrl
  }
  return ''
}

export default function CompanyAnnouncement(props: AnnouncementPage) {
  const { navigation, draftMode, currentAnnouncement, announcements } = props
  const { Release } = currentAnnouncement
  const { Title, HtmlBody, Images, PublishDate, Intro } = Release
  const imageUrl = getPrimaryImageUrl(Images)

  return (
    <>
      <Seo
        seo={{
          title: Title,
          description: Intro,
          image: imageUrl,
          canonicalUrl: '',
          robots: 'index,follow', // Default value, can be customized
        }}
      />
      <AnnouncementTemplate
        slug="company-announcement"
        navigation={navigation}
        draftMode={draftMode}
        leftColumn={{
          heading: Title,
          content: HtmlBody,
          date: new Date(PublishDate),
          imageUrl,
          intro: Intro,
        }}
        rightColumn={{
          relatedContents: getLatestAnnouncements(announcements, currentAnnouncement),
        }}
      />
    </>
  )
}

export const getServerSideProps: GetServerSideProps<AnnouncementPage, Query> = async (ctx) => {
  const { query = {}, params = {}, draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)
  const encryptedId = query.id as string

  if (!encryptedId) {
    return { notFound: true }
  }

  try {
    const [navigation, announcements, currentAnnouncement] = await Promise.all([
      getMenus(client),
      GetDataFromCision('announcement'),
      getDetailedAnnouncementFromCision(encryptedId).catch(() => null),
    ])

    const announcementExists = announcements?.Releases?.some(
      (release) => release.EncryptedId === encryptedId,
    )

    if (!announcementExists || !currentAnnouncement) {
      return { notFound: true }
    }

    return {
      props: {
        currentAnnouncement,
        announcements,
        navigation,
        draftMode,
        token: draftMode ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching announcement:', error)
    return { notFound: true }
  }
}
