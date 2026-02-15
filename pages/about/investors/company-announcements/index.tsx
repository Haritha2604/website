import CommonListingTemplate from 'components/CommonListingTemplate/CommonListingTemplate'
import { GetDataFromCision } from 'lib/cision'
import { CisionAnnouncements } from 'lib/CisionTypes'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Investors, SharedTemplateProps } from 'lib/types'
import { GetServerSideProps } from 'next'

interface Query {
  [key: string]: string
}

interface AnnouncementsTemplate extends SharedTemplateProps {
  content: Pick<Investors, 'announcements'>
  announcementsData: CisionAnnouncements
}

export default function Announcements(props: AnnouncementsTemplate) {
  const { navigation, draftMode, content, announcementsData } = props

  return (
    <CommonListingTemplate
      navigation={navigation}
      title={content.announcements.title}
      people={content.announcements.people}
      draftMode={draftMode}
      items={announcementsData.Releases}
      slug="company-announcement"
      itemsPerPage={content.announcements.itemsPerPage}
      seo={content.announcements.seo}
    />
  )
}

export const getServerSideProps: GetServerSideProps<AnnouncementsTemplate> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)

  try {
    const [navigation, content, announcementsData] = await Promise.all([
      getMenus(client),
      getContent('investors', undefined, undefined, client) as Promise<Investors>,
      GetDataFromCision('announcement'),
    ])

    if (!content || !content.announcements) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        announcementsData,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
    }
  } catch (error) {
    console.error('Error fetching announcements data:', error)

    return {
      notFound: true,
    }
  }
}
