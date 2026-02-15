import SomeOfOurCustomerPageTemplate from 'components/CustomerPage/SomeOfOurCustomerPageTemplate'
import { DEFAULT_REVALIDATE } from 'lib/revalidate'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenus, getSomeOfOurCustomersManagedServicesPage } from 'lib/sanity.client'
import type { Navigation_V2, SidebarMenu, SomeOfOurCustomers } from 'lib/types'
import type { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'
import { getLocaleFromContext } from '@/utils/getLocaleFromContext'

interface Query {
  [key: string]: string
}

interface SomeOfOurCustomerProps extends SharedPageProps {
  content: {
    shared: {
      someOfOurCustomers: SomeOfOurCustomers
      sidebarMenu: SidebarMenu
    }
    consulting: {
      someOfOurCustomers: SomeOfOurCustomers
      sidebarMenu: SidebarMenu
    }
    outsourcing: {
      someOfOurCustomers: SomeOfOurCustomers
      sidebarMenu: SidebarMenu
    }
  }
  navigation: Navigation_V2
}

export default function SomeOfOurCustomer(props: SomeOfOurCustomerProps) {
  const { navigation, draftMode, content } = props

  return (
    <SomeOfOurCustomerPageTemplate navigation={navigation} page={content} draftMode={draftMode} />
  )
}

export const getStaticProps: GetStaticProps<SomeOfOurCustomerProps> = async (ctx) => {
  const { preview = false } = ctx
  const client = getClient(preview ? { token: readToken } : undefined)
  const locale = getLocaleFromContext(ctx)
  try {
    const [navigation, content] = await Promise.all([
      getMenus(client, locale),
      getSomeOfOurCustomersManagedServicesPage(client, locale) as Promise<any>,
    ])

    if (!content) {
      return {
        notFound: true,
      }
    }

    return {
      props: {
        content,
        navigation,
        draftMode: preview,
        token: preview ? readToken : '',
      },
      revalidate: DEFAULT_REVALIDATE,
    }
  } catch (error) {
    console.error('Error fetching data:', error)

    return {
      notFound: true,
    }
  }
}
