import axios from 'axios'
import type { CisionAnnouncement, CisionAnnouncements, Release } from 'lib/CisionTypes'
import { apiVersion, dataset, projectId, useCdn } from 'lib/sanity.api'
import {
  documentSlugsQuery,
  dynamicPageBySlugQuery,
  dynamicPageSlugsQuery,
  getAllClients,
  getDocumentWithSlugAndFields,
  navigation_v2_Query,
} from 'lib/sanity.queries'
import type {
  availableDocumentTypes,
  Client,
  DocumentTypeMappings,
  DynamicPageType,
  Navigation,
  Navigation_V2,
} from 'lib/types'
import { createClient, groq, type SanityClient } from 'next-sanity'

import {
  clientsField,
  customerStoriesPageFields,
  insightsBlogFields,
  insightsResourceLibraryFields,
  insightsWebinarFields,
  someOfOurCustomersFields,
} from './queryFields'
import { getAllDocuments } from './sanity.queries'

export function getClient(preview?: { token: string }): SanityClient {
  if (preview && !preview.token) {
    throw new Error('You must provide a token to preview drafts')
  }

  const isPreview = Boolean(preview)

  return createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: isPreview ? false : useCdn,
    perspective: isPreview ? 'previewDrafts' : 'published',
    // Keep source maps only when previewing to reduce response size in production
    resultSourceMap: isPreview,
    ...(isPreview
      ? {
          token: preview?.token,
          ignoreBrowserTokenWarning: true,
        }
      : {}),
  })
}

const client = getClient()

export const getSanityImageConfig = () => getClient()

type CisionReleaseFilterMode = 'regulatory-only' | 'exclude-regulatory'

const filterCisionReleases = (
  feed: CisionAnnouncements | null,
  mode: CisionReleaseFilterMode,
): CisionAnnouncements | null => {
  if (!feed) {
    return feed
  }

  const shouldInclude = (release: Release) =>
    mode === 'regulatory-only' ? release.IsRegulatory : !release.IsRegulatory

  return {
    ...feed,
    Releases: (feed.Releases || []).filter(shouldInclude),
  }
}

export async function getMenus(client: SanityClient, locale?: string): Promise<Navigation_V2> {
  let query = navigation_v2_Query

  if (locale) {
    query = query.replace(
      `*[_type == 'navigation_v2'`,
      `*[_type == 'navigation_v2' && language == "${locale}"`,
    )
  }

  const res = await client.fetch(query)
  return res
}
export async function getNavigation(): Promise<Navigation> {
  const res = await client.fetch(navigation_v2_Query)
  return res
}
export async function getAllDocumentSlugs(documentType: availableDocumentTypes): Promise<string[]> {
  return (
    (await client.fetch<string[]>(documentSlugsQuery, {
      documentType,
    })) || []
  )
}

export async function getContent(
  documentType: availableDocumentTypes,
  slug?: string,
  locale?: string,
  clientParam?: SanityClient,
): Promise<DocumentTypeMappings[typeof documentType]> {
  let query = getDocumentWithSlugAndFields(documentType, slug)
  const clientToUse = clientParam || client

  if (locale) {
    query = query.replace(
      `*[_type == "${documentType}"`,
      `*[_type == "${documentType}" && language == "${locale}"`,
    )
  }

  return (await clientToUse.fetch(query)) || ({} as DocumentTypeMappings[typeof documentType])
}

export async function getCustomerStoriesPage(clientParam?: SanityClient, locale?: string) {
  const clientToUse = clientParam || client
  return await clientToUse.fetch(
    groq`*[_type == "insights" && language == $locale][0]{${customerStoriesPageFields}}`,
    { locale: locale || 'en' },
  )
}

export async function getBlogPage(clientParam?: SanityClient, locale?: string) {
  const clientToUse = clientParam || client
  return await clientToUse.fetch(
    groq`*[_type == "insights" && language == $locale][0]{${insightsBlogFields}}`,
    { locale: locale || 'en' },
  )
}

export async function getEventsWebinarsPage(clientParam?: SanityClient, locale?: string) {
  const clientToUse = clientParam || client
  return await clientToUse.fetch(
    groq`*[_type == "insights" && language == $locale][0]{${insightsWebinarFields}}`,
    { locale: locale || 'en' },
  )
}

export async function getResourceLibraryPage(clientParam?: SanityClient, locale?: string) {
  const clientToUse = clientParam || client
  return await clientToUse.fetch(
    groq`*[_type == "insights" && language == $locale][0]{${insightsResourceLibraryFields}}`,
    { locale: locale || 'en' },
  )
}

export async function getSomeOfOurCustomersManagedServicesPage(
  clientParam?: SanityClient,
  locale?: string,
) {
  const clientToUse = clientParam || getClient()
  const res = await clientToUse.fetch(
    groq`*[_type == "insights" && language == $locale][0]{
            shared{
                someOfOurCustomers{${someOfOurCustomersFields}},
                sidebarMenu
            },
            consulting{
                someOfOurCustomers{${someOfOurCustomersFields}},
                sidebarMenu
            },
            outsourcing{
                someOfOurCustomers{${someOfOurCustomersFields}},
                sidebarMenu
            }
        }`,
    { locale: locale || 'en' },
  )

  if (!res) {
    return null
  }
  return res as any
}

export const getManagedResourcesClient = async (slug: string): Promise<Client | null> => {
  const client = getClient()
  const res = await client.fetch(
    `*[_type == "client" && managedResourcesSlug.current == "${slug}"][0]{${customerStoriesPageFields}}`,
  )
  if (!res) {
    return null
  }
  return res as Client
}
export const getManagedServiceClient = async (
  slug: string,
  clientParam?: SanityClient,
  locale?: string,
): Promise<Client | null> => {
  const clientToUse = clientParam || client
  const res = await clientToUse.fetch(
    groq`*[_type == "client" && managedServicesSlug.current == $slug && language == $locale][0]{${clientsField}}`,
    { slug, locale: locale || 'en' },
  )
  if (!res) {
    return null
  }
  return res as Client
}

export const getConsultingClient = async (
  slug: string,
  clientParam?: SanityClient,
  locale?: string,
): Promise<Client | null> => {
  const clientToUse = clientParam || client
  const res = await clientToUse.fetch(
    groq`*[_type == "client" && consultingSlug.current == $slug && language == $locale][0]{${clientsField}}`,
    { slug, locale: locale || 'en' },
  )
  if (!res) {
    return null
  }
  return res as Client
}

export const getConsultingResourcesClient = async (
  slug: string,
  clientParam?: SanityClient,
): Promise<Client | null> => {
  const clientToUse = clientParam || client
  const res = await clientToUse.fetch(
    `*[_type == "client" && consultingResourcesSlug.current == "${slug}"][0]{${clientsField}}`,
  )
  if (!res) {
    return null
  }
  return res as Client
}
export async function getAllDocumentsByType(
  documentType: availableDocumentTypes,
): Promise<DocumentTypeMappings[typeof documentType][]> {
  return (await client.fetch(getAllDocuments(documentType))) || null
}

export async function getClients(clientParam?: SanityClient): Promise<Client[]> {
  const clientToUse = clientParam || client
  const clients = await clientToUse.fetch(getAllClients())
  const clientsWithStory = clients.filter((client: any) => client.hasStory === true)

  return clientsWithStory
}

export async function getSomeOfOPurCustomers(): Promise<Client[]> {
  const clients = await client.fetch(getAllClients())
  const clientsWithStory = clients.filter(`*[_type =="insights"]{${someOfOurCustomersFields}}`)

  return clientsWithStory
}

export async function getDynamicPageBySlug(
  slug: string,
  language: string = 'en',
  clientParam?: SanityClient,
): Promise<DynamicPageType | null> {
  const clientToUse = clientParam || client
  if (!slug) {
    return null
  }
  return await clientToUse.fetch(dynamicPageBySlugQuery, {
    slug,
    language,
  })
}

export async function getDynamicPageSlugs(
  clientParam?: SanityClient,
): Promise<Array<{ slug: string; language?: string }>> {
  const clientToUse = clientParam || client
  return await clientToUse.fetch(dynamicPageSlugsQuery)
}

export async function getDetailedAnnouncementFromCision(
  encryptedId: string,
): Promise<CisionAnnouncement> {
  const response = await axios.get(
    `http://publish.ne.cision.com/papi/Release/${encryptedId}?format=json`,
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

export async function getNewsFromCision(): Promise<CisionAnnouncements | null> {
  try {
    const response = await axios.get(
      'http://publish.ne.cision.com/papi/NewsFeed/9CFB2EB5E35B43DAB952E4D8D458F5AC?format=json',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )
    const filteredNews = filterCisionReleases(
      response?.data as CisionAnnouncements,
      'exclude-regulatory',
    )
    if (filteredNews) {
      return filteredNews
    } else {
      console.warn('No data received from Cision API')
      return null
    }
  } catch (error) {
    console.error('Error fetching news from Cision:', error)
    return null
  }
}

export async function getNewsFromCisionGerman(): Promise<CisionAnnouncements | null> {
  try {
    const response = await axios.get(
      'http://publish.ne.cision.com/papi/NewsFeed/2AEE8AF935574B19B2DAB41241827299?format=json',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )
    const filteredNews = filterCisionReleases(
      response?.data as CisionAnnouncements,
      'regulatory-only',
    )
    if (filteredNews) {
      return filteredNews
    } else {
      console.warn('No data received from Cision API')
      return null
    }
  } catch (error) {
    console.error('Error fetching news from Cision:', error)
    return null
  }
}

export async function getNewsFromCisionPolish(): Promise<CisionAnnouncements | null> {
  try {
    const response = await axios.get(
      'http://publish.ne.cision.com/papi/NewsFeed/EFD5C6D063CB4F98A8E61581D2AAA664?format=json',
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    )
    const filteredNews = filterCisionReleases(
      response?.data as CisionAnnouncements,
      'exclude-regulatory',
    )
    if (filteredNews) {
      return filteredNews
    } else {
      console.warn('No data received from Cision API')
      return null
    }
  } catch (error) {
    console.error('Error fetching news from Cision:', error)
    return null
  }
}
