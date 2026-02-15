import { LocationPageTemplate } from 'components/LocationPage'
import { readToken } from 'lib/sanity.api'
import { getClient, getContent, getMenus } from 'lib/sanity.client'
import type { Location, Navigation_V2, Offices } from 'lib/types'
import type { GetServerSideProps } from 'next'
import type { SharedPageProps } from 'pages/_app'

interface LocationProps extends SharedPageProps {
  offices: Offices
  content: Location
  locations: string[]
  navigation: Navigation_V2
}

interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: LocationProps) {
  const { navigation, offices, content, locations, draftMode } = props

  return (
    <LocationPageTemplate
      offices={offices}
      content={content}
      navigation={navigation}
      locations={locations}
      draftMode={props.draftMode}
    />
  )
}

export const getServerSideProps: GetServerSideProps<LocationProps> = async (ctx) => {
  const { params, preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const slug = params?.slug as string | undefined
  try {
    const [navigation, offices] = await Promise.all([
      getMenus(client),
      getContent('offices', undefined, undefined, client) as Promise<Offices>,
    ])

    const filteredLocations = offices.offices
      .filter((office) => office.location) // Ensure valid locations
      .map((office) => office.location)

    // Check if slug already contains "offices/" prefix
    // Some slugs might already include "offices/" from previous schema implementation
    const locationPath = slug?.startsWith('offices/') ? slug : `offices/${slug}`

    const [content, locations] = await Promise.all([
      getContent('location', locationPath, undefined, client) as Promise<Location>,
      Promise.resolve(filteredLocations), // If you need filtered locations directly
    ])

    if (!content || !filteredLocations.length || !content.slug) {
      return { notFound: true }
    }

    return {
      props: {
        offices,
        content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
        locations,
      },
    }
  } catch (error) {
    console.error('Error fetching location data:', error)

    return {
      notFound: true,
    }
  }
}
