import { CopyIcon, RefreshIcon } from '@sanity/icons'
import { Button, Card, Flex, Heading, Stack, Text, TextInput } from '@sanity/ui'
import {
  fetchSharedAccessQuery,
  urlSearchParamPreviewPathname,
  urlSearchParamPreviewSecret,
} from '@sanity/preview-url-secret/constants'
import { enablePreviewAccessSharing } from '@sanity/preview-url-secret/toggle-preview-access-sharing'
import { DRAFT_MODE_ROUTE } from 'lib/sanity.api'
import React, { useEffect, useMemo, useState } from 'react'
import { set, unset, useClient, useCurrentUser, useFormValue } from 'sanity'
import { StringInputProps } from 'sanity'

const fallbackBaseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || (typeof location !== 'undefined' ? location.origin : '')

type LinkTarget = {
  key: string
  label: string
  path?: string
  section?: string
}

type ResolvedLink = { key: string; label: string; url: string }

type CopyConfig = { description: string }

export default function PreviewLinkInput(props: StringInputProps) {
  const { value, onChange, path } = props
  const client = useClient({ apiVersion: '2025-02-19' })
  const user = useCurrentUser()
  const documentType = useFormValue(['_type']) as string | undefined
  const slugValue = useFormValue(['slug', 'current']) as string | undefined
  const slugField = useFormValue(['slug']) as { current?: string } | string | undefined
  const consultingResourcesSlugValue = useFormValue(['consultingResourcesSlug', 'current']) as
    | string
    | undefined
  const consultingResourcesSlugField = useFormValue(['consultingResourcesSlug']) as
    | { current?: string }
    | string
    | undefined
  const managedServicesResourcesSlugValue = useFormValue([
    'managedServicesResourcesSlug',
    'current',
  ]) as string | undefined
  const managedServicesResourcesSlugField = useFormValue(['managedServicesResourcesSlug']) as
    | { current?: string }
    | string
    | undefined
  const consultingCustomerSlugValue = useFormValue(['consultingSlug', 'current']) as
    | string
    | undefined
  const consultingCustomerSlugField = useFormValue(['consultingSlug']) as
    | { current?: string }
    | string
    | undefined
  const managedCustomerSlugValue = useFormValue(['managedServicesSlug', 'current']) as
    | string
    | undefined
  const managedCustomerSlugField = useFormValue(['managedServicesSlug']) as
    | { current?: string }
    | string
    | undefined
  const languageValue = useFormValue(['language']) as string | undefined
  const [status, setStatus] = useState<'idle' | 'loading' | 'missingSlug' | 'error'>('idle')
  const [error, setError] = useState<string>()
  const [links, setLinks] = useState<ResolvedLink[]>([])

  const slug = resolveSlugValue(slugValue, slugField)
  const consultingResourcesSlug = resolveSlugValue(
    consultingResourcesSlugValue,
    consultingResourcesSlugField,
  )
  const managedResourcesSlug = resolveSlugValue(
    managedServicesResourcesSlugValue,
    managedServicesResourcesSlugField,
  )
  const consultingCustomerSlug = resolveSlugValue(
    consultingCustomerSlugValue,
    consultingCustomerSlugField,
  )
  const managedCustomerSlug = resolveSlugValue(managedCustomerSlugValue, managedCustomerSlugField)
  const isWebinarPage =
    documentType === 'insights' &&
    Array.isArray(path) &&
    path.some((segment) => segment === 'webinar')
  const language = languageValue || 'en'
  const localePrefix = language && language !== 'en' ? `/${language}` : ''

  const baseUrl = useMemo(() => resolveBaseUrlForLanguage(fallbackBaseUrl, language), [language])
  const copy = useMemo<CopyConfig>(() => {
    const key = isWebinarPage
      ? 'insights-webinar'
      : (documentType as 'resource' | 'client' | 'dynamicPage' | 'default')

    return (
      {
        resource: {
          description:
            'Share preview links for this resource library entry before publishing. Links work for both consulting and managed-services routes.',
        },
        client: {
          description:
            'Share preview links for this customer story across consulting and managed-services routes (customers and resources).',
        },
        dynamicPage: {
          description: 'Share a preview link for this dynamic landing page before publishing.',
        },
        'insights-webinar': {
          description:
            'Share preview links for the Events & Webinars page across consulting and managed-services routes.',
        },
        default: {
          description:
            'Share one of the links below to let stakeholders view this blog in preview mode before publishing. Links work for both consulting and managed-services routes.',
        },
      }[key] || {
        description:
          'Share one of the links below to let stakeholders view this blog in preview mode before publishing. Links work for both consulting and managed-services routes.',
      }
    )
  }, [documentType, isWebinarPage])

  useEffect(() => {
    generateLink().catch((err) => {
      console.error('Failed to generate preview link', err)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    slug,
    language,
    consultingResourcesSlug,
    managedResourcesSlug,
    consultingCustomerSlug,
    managedCustomerSlug,
    documentType,
    isWebinarPage,
    baseUrl,
  ])

  async function ensureSharedSecret(resolvedBaseUrl: string) {
    const existing = await client.fetch<string | null>(fetchSharedAccessQuery)
    if (existing) return existing

    const result = await enablePreviewAccessSharing(
      client,
      'blog-preview-field',
      resolvedBaseUrl,
      user?.id || 'unknown-user',
    )
    return result?.secret
  }

  function buildPreviewUrl(base: string, secret: string, pathname: string) {
    const url = new URL(DRAFT_MODE_ROUTE, base)
    url.searchParams.set(urlSearchParamPreviewSecret, secret)
    url.searchParams.set(urlSearchParamPreviewPathname, pathname)
    return url.toString()
  }

  function getLinkTargets(): LinkTarget[] {
    if (isWebinarPage) {
      const relativePath = 'resources/events-webinars'
      return [
        {
          key: 'consulting',
          label: 'Consulting',
          path: relativePath,
          section: 'consulting',
        },
        {
          key: 'managed',
          label: 'Managed services',
          path: relativePath,
          section: 'managed-services',
        },
      ]
    }

    if (documentType === 'resource') {
      if (!slug) return []

      const relativePath = `resources/resource-library/${slug}`
      return [
        {
          key: 'consulting',
          label: 'Consulting',
          path: relativePath,
          section: 'consulting',
        },
        {
          key: 'managed',
          label: 'Managed services',
          path: relativePath,
          section: 'managed-services',
        },
      ]
    }

    if (documentType === 'client') {
      return [
        {
          key: 'consulting-resources',
          label: 'Consulting (resources)',
          path: consultingResourcesSlug,
        },
        {
          key: 'managed-resources',
          label: 'Managed services (resources)',
          path: managedResourcesSlug,
        },
        {
          key: 'consulting-customers',
          label: 'Consulting (customers)',
          path: consultingCustomerSlug,
        },
        {
          key: 'managed-customers',
          label: 'Managed services (customers)',
          path: managedCustomerSlug,
        },
      ].filter((target) => Boolean(target.path)) as LinkTarget[]
    }

    if (documentType === 'dynamicPage') {
      if (!slug) return []
      return [
        {
          key: 'dynamic',
          label: 'Dynamic page',
          path: slug,
        },
      ]
    }

    if (!slug) return []
    const relativePath = `resources/blog/${slug}`
    return [
      {
        key: 'consulting',
        label: 'Consulting',
        path: relativePath,
        section: 'consulting',
      },
      {
        key: 'managed',
        label: 'Managed services',
        path: relativePath,
        section: 'managed-services',
      },
    ]
  }

  function buildLocalizedPath(target: LinkTarget): string | null {
    if (!target.path) return null
    const pathWithoutLeading = target.path.replace(/^\//, '')
    const pathWithSection = target.section
      ? `/${target.section}/${pathWithoutLeading}`
      : target.path.startsWith('/')
        ? target.path
        : `/${pathWithoutLeading}`

    return `${localePrefix}${pathWithSection}`
  }

  async function generateLink() {
    const targets = getLinkTargets()
    if (targets.length === 0) {
      setStatus('missingSlug')
      setLinks([])
      setError(undefined)
      onChange?.(unset())
      return
    }
    if (!baseUrl) {
      setStatus('error')
      setError('Set NEXT_PUBLIC_BASE_URL to generate preview links.')
      return
    }
    const resolvedBaseUrl = baseUrl

    setStatus('loading')
    setError(undefined)
    try {
      const secret = await ensureSharedSecret(resolvedBaseUrl)
      if (!secret) {
        throw new Error('Unable to create or fetch a preview secret')
      }

      const computedLinks = targets
        .map((target) => {
          const pathname = buildLocalizedPath(target)
          if (!pathname) return null
          return {
            key: target.key,
            label: target.label,
            url: buildPreviewUrl(resolvedBaseUrl, secret, pathname),
          }
        })
        .filter(Boolean) as ResolvedLink[]

      setLinks(computedLinks)
      setStatus('idle')

      if (computedLinks[0]?.url && value !== computedLinks[0].url) {
        onChange?.(set(computedLinks[0].url))
      }
    } catch (err) {
      setStatus('error')
      setError((err as Error).message)
    }
  }

  return (
    <Stack space={3}>
      <Heading size={1}>Draft preview link</Heading>
      <Text size={1}>{copy.description}</Text>

      {status === 'missingSlug' && (
        <Card padding={3} tone="caution" radius={2}>
          <Text size={1}>Add a slug to generate the preview links.</Text>
        </Card>
      )}

      {error && (
        <Card padding={3} tone="critical" radius={2}>
          <Text size={1}>{error}</Text>
        </Card>
      )}

      {status === 'loading' && (
        <Card padding={3} tone="primary" radius={2}>
          <Flex align="center" gap={3}>
            <RefreshIcon />
            <Text size={1}>Building preview links...</Text>
          </Flex>
        </Card>
      )}

      {links.map((link, index) => (
        <PreviewRow key={link.key} label={link.label} url={link.url} muted={index > 0} />
      ))}

      <Button icon={RefreshIcon} text="Regenerate links" mode="ghost" onClick={generateLink} />
    </Stack>
  )
}

function PreviewRow({
  label,
  url,
  muted = false,
}: {
  label: string
  url: string
  muted?: boolean
}) {
  return (
    <Stack space={2}>
      <Text size={1} weight="semibold" muted={muted}>
        {label} preview
      </Text>
      <Flex gap={2}>
        <TextInput value={url} readOnly style={{ flex: 1 }} />
        <Button
          icon={CopyIcon}
          text="Copy"
          aria-label={`Copy ${label} preview link`}
          onClick={() => navigator.clipboard?.writeText(url)}
        />
      </Flex>
    </Stack>
  )
}

function resolveSlugValue(
  slugValue: string | undefined,
  slugField: { current?: string } | string | undefined,
): string | undefined {
  return typeof slugValue === 'string'
    ? slugValue
    : typeof slugField === 'string'
      ? slugField
      : slugField?.current
}

function resolveBaseUrlForLanguage(
  baseUrl: string | undefined,
  language: string,
): string | undefined {
  if (!baseUrl) return undefined

  const productionDomains = {
    en: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    de: `${process.env.NEXT_PUBLIC_BASE_URL_DE}`,
    pl: `${process.env.NEXT_PUBLIC_BASE_URL_PL}`,
  }
  const testingDomains = {
    en: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    de: `${process.env.NEXT_PUBLIC_BASE_URL_DE}`,
    pl: `${process.env.NEXT_PUBLIC_BASE_URL_PL}`,
  }

  try {
    const url = new URL(baseUrl)
    if (language === 'en') return url.origin

    const isTesting = url.hostname.includes('testingzalaris')
    const mappedDomain = (isTesting ? testingDomains : productionDomains)[
      language as keyof typeof productionDomains
    ]

    if (mappedDomain) {
      url.hostname = mappedDomain
      url.protocol = url.protocol || 'https:'
    }
    return url.origin
  } catch {
    if (language === 'en') return baseUrl
    const mappedDomain = productionDomains[language as keyof typeof productionDomains]
    return mappedDomain ? `https://${mappedDomain}` : baseUrl
  }
}
