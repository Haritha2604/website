import axios from 'axios'

import { CisionAnnouncements } from './CisionTypes'

// const newsIdentifier = "0BCE688FE3C042ABA323B08AAA7F382F"
const announcementIdentifier = 'A412699CD6404E5EB8C280ED635EA901'
const announcementIdentifier1 = 'C258B0DE29C64535B2BC89251BCE0A06'

const requestNewsFromCision = async (): Promise<CisionAnnouncements> => {
  const response = await axios.get(
    `https://publish.ne.cision.com/papi/NewsFeed/${announcementIdentifier}?format=json`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        accessLevel: 'View',
      },
    },
  )
  return response.data
}

const requestNewsFromCision1 = async (): Promise<CisionAnnouncements> => {
  const response = await axios.get(
    `https://publish.ne.cision.com/papi/NewsFeed/${announcementIdentifier1}?format=json`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        accessLevel: 'View',
      },
    },
  )
  return response.data
}

type CisionFeedType = 'announcement' | 'news'

export const GetDataFromCision = async (
  type: CisionFeedType = 'announcement',
): Promise<CisionAnnouncements> => {
  const [news, news1] = await Promise.all([requestNewsFromCision(), requestNewsFromCision1()])

  // Combine the releases from both sources
  const combinedReleases = [...news.Releases, ...news1.Releases].sort(
    (a, b) => new Date(b.PublishDate).getTime() - new Date(a.PublishDate).getTime(),
  )

  // General news must not surface regulatory/investor announcements
  const releases =
    type === 'news' ? combinedReleases.filter((release) => !release.IsRegulatory) : combinedReleases

  return {
    ...news,
    Releases: releases,
  }
}
