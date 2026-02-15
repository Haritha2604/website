import AnnouncementTemplate from 'components/AnnouncementTemplate'
import { GetDataFromCision } from 'lib/cision'
import { CisionAnnouncement, CisionAnnouncements } from 'lib/CisionTypes'
import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getDetailedAnnouncementFromCision,
  getMenus,
  getNewsFromCision,
  getNewsFromCisionGerman,
} from 'lib/sanity.client'
import type { SharedTemplateProps } from 'lib/types'
import { GetServerSideProps } from 'next'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface Query {
  [key: string]: string
}

interface AnnouncementPage extends SharedTemplateProps {
  currentNews: CisionAnnouncement
  news: CisionAnnouncements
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

export default function News(props: AnnouncementPage) {
  const { navigation, draftMode, currentNews, news } = props

  const { Release } = currentNews
  const { Title, HtmlBody, Images, PublishDate, Intro } = Release
  const imageUrl = getPrimaryImageUrl(Images)

  return (
    <>
      <AnnouncementTemplate
        slug="news"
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
          relatedContents: getLatestAnnouncements(news || ({ Releases: [] } as any), currentNews),
        }}
      />
    </>
  )
}

export const getServerSideProps: GetServerSideProps<AnnouncementPage, Query> = async (ctx) => {
  const { query = {}, params = {}, draftMode = false } = ctx
  const locale = getLocaleFromContext(ctx)
  const client = getClient(draftMode ? { token: readToken } : undefined)
  const encryptedId = query.id as string
  if (!encryptedId) {
    return {
      notFound: true,
    }
  }

  const [navigation, currentNews, news] = await Promise.all([
    getMenus(client, locale),
    getDetailedAnnouncementFromCision(encryptedId),
    locale === 'de' ? getNewsFromCisionGerman() : getNewsFromCision(),
  ])
  if (!currentNews || !navigation) {
    return {
      notFound: true,
    }
  }

  // Fallback: if locale-specific feed returns empty, use default EN feed
  let resolvedNews = news
  if (!resolvedNews?.Releases?.length) {
    resolvedNews = await getNewsFromCision()
  }
  if (!resolvedNews?.Releases?.length) {
    // As a final fallback, use the combined feeds helper
    resolvedNews = await GetDataFromCision('news')
  }
  if (!resolvedNews) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      currentNews,
      news: resolvedNews,
      navigation,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
