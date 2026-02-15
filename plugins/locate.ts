import { map, Observable } from 'rxjs'
import { DocumentLocationResolver, DocumentLocationsState } from 'sanity/presentation'

export const locate: DocumentLocationResolver = (params, context) => {
  if (params.type === 'settings') {
    return {
      message: 'This document is used on all pages',
      tone: 'caution',
    } satisfies DocumentLocationsState
  }

  if (params.type === 'landingPage') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title, "lang": coalesce(__i18n_lang, language)}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; lang?: string | null } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.lang || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const root = locale === 'en' ? '/' : `/${locale}`

        return {
          locations: [
            { title: 'About (main)', href: root },
            { title: 'Consulting', href: `${prefix}/consulting` },
            {
              title: 'Managed Services',
              href: `${prefix}/managed-services`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'industryPage') {
    // Fetch the industry page document
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id && defined(slug.current)][0]{slug,title,"lang": coalesce(__i18n_lang, language)}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string }
      title: string | null
      lang?: string | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc?.slug?.current) {
          return {
            message: 'Missing slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        const baseSlug = doc.slug.current.replace('who-we-serve/', '')
        const language = (doc.lang || 'en').toLowerCase()

        return {
          locations: [
            {
              title: doc.title || 'Industry Page',
              href:
                language === 'en'
                  ? `/who-we-serve/${baseSlug}`
                  : `/${language}/who-we-serve/${baseSlug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'productCategoryV2') {
    // Map Category (V2) documents to the managed-services category route
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id && defined(slug.current)][0]{slug, name, title, language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string }
      name?: string | null
      title?: string | null
      language?: string | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc?.slug?.current) {
          return {
            message: 'Missing slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        // Sanity slug is stored like "managed-services/<category>" or "consulting/<category>"
        const full = doc.slug.current
        const section = full.startsWith('consulting/') ? 'consulting' : 'managed-services'
        const base = full.replace(/^managed-services\//, '').replace(/^consulting\//, '')
        const language = (doc.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`

        return {
          locations: [
            {
              title: doc.title || doc.name || 'Category',
              href: `${prefix}/${section}/${base}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'productGroupV2') {
    // Resolve section/path from referenced category (ProductCategory)
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{
                slug,
                name,
                title,
                language,
                "category": ProductCategory[0]->{slug, language}
            }`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string } | null
      name?: string | null
      title?: string | null
      language?: string | null
      category?: {
        slug?: { current: string } | null
        language?: string | null
      } | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        const groupSlug = doc?.slug?.current || ''
        const catSlug = doc?.category?.slug?.current || ''
        if (!groupSlug || !catSlug) {
          return {
            message: 'Missing group or category slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        const section = catSlug.startsWith('consulting/') ? 'consulting' : 'managed-services'
        const categoryBase = catSlug.replace(/^(managed-services|consulting)\//, '')
        const language = ((doc as any)?.language || doc?.category?.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`

        return {
          locations: [
            {
              title: doc?.title || doc?.name || 'Group',
              href: `${prefix}/${section}/${categoryBase}/${groupSlug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'productV2') {
    // Map Product (V2) documents using referenced group and category
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{
                slug,
                name,
                title,
                language,
                "category": ProductCategory[0]->{slug, language},
                "group": productGroup[0]->{slug}
            }`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string } | null
      name?: string | null
      title?: string | null
      language?: string | null
      category?: {
        slug?: { current: string } | null
        language?: string | null
      } | null
      group?: { slug?: { current: string } | null } | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        const productSlug = doc?.slug?.current || ''
        const catSlug = doc?.category?.slug?.current || ''
        const groupSlug = doc?.group?.slug?.current || ''
        if (!productSlug || !catSlug || !groupSlug) {
          return {
            message: 'Missing product/group/category slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        const section = catSlug.startsWith('consulting/') ? 'consulting' : 'managed-services'
        const categoryBase = catSlug.replace(/^(managed-services|consulting)\//, '')
        const language = (doc?.language || doc?.category?.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`

        return {
          locations: [
            {
              title: doc?.title || doc?.name || 'Product',
              href: `${prefix}/${section}/${categoryBase}/${groupSlug}/${productSlug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'blog') {
    // Individual blog article → present under both sections
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id && defined(slug.current)][0]{slug, title, language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string }
      title?: string | null
      language?: string | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc?.slug?.current) {
          return {
            message: 'Missing slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        const language = (doc.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`
        const slug = doc.slug.current

        return {
          locations: [
            {
              title: doc.title || 'Blog (Consulting)',
              href: `${prefix}/consulting/resources/blog/${slug}`,
            },
            {
              title: doc.title || 'Blog (Managed Services)',
              href: `${prefix}/managed-services/resources/blog/${slug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'companyOverview') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc?.title || 'Company Overview',
              href: `${prefix}/about/company-overview`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'distributionProducts') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc?.title || 'Distribution & Products',
              href: `${prefix}/about/distribution-products`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'sustainability') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc?.title || 'Sustainability',
              href: `${prefix}/about/sustainability`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'whyInvestInZalaris') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc?.title || 'Why Invest In Zalaris',
              href: `${prefix}/about/investors/why-invest-in-zalaris`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'corporateGovernance') {
    if (params.id.startsWith('drafts.')) return null

    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: 'Investor Relation Policy',
              href: `${prefix}/about/investors/corporate-governance/investor-relation-policy`,
            },
            {
              title: 'Corporate Governance Policy',
              href: `${prefix}/about/investors/corporate-governance/corporate-governance-policy`,
            },
            {
              title: 'Nomination Committee',
              href: `${prefix}/about/investors/corporate-governance/nomination-committee`,
            },
            {
              title: 'Articles & Associations for Zalaris ASA',
              href: `${prefix}/about/investors/corporate-governance/articles-and-associations-for-zalaris-asa`,
            },
            {
              title: 'Whistleblowing Channel',
              href: `${prefix}/about/investors/corporate-governance/whistleblowing-channel`,
            },
            {
              title: 'Board of Directors',
              href: `${prefix}/about/investors/corporate-governance/board-of-directors`,
            },
            {
              title: 'Management Team',
              href: `${prefix}/about/investors/corporate-governance/management-team`,
            },
          ],
        }
      }),
    )
  }
  if (params.type === 'reportPresentation') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Reports & Presentations',
              href: `${prefix}/about/investors/reports-presentations`,
            },
            {
              title: 'Financial Calendar',
              href: `${prefix}/about/investors/financial-calendar`,
            },
            {
              title: 'Download Reports',
              href: `${prefix}/about/investors/download-files`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'alliancesPartners') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Alliances & Partners',
              href: `${prefix}/alliances-partners`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'sponsorship') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,name,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      title?: string
      name?: string
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || doc?.name || 'Corporate Sponsorships',
              href: `${prefix}/sponsorships`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'sponsor') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{name,title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      name?: string
      title?: string
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || doc?.name || 'Corporate Sponsorships',
              href: `${prefix}/sponsorships`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'cisionNews') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'News Listing',
              href: `${prefix}/news`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'boardManagementShare') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id && defined(slug.current)][0]{slug,title,name,pageType,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string }
      title?: string | null
      name?: string | null
      pageType?: string | null
      language?: string | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc?.slug?.current) {
          return {
            message: 'Missing slug',
            tone: 'caution',
          } as DocumentLocationsState
        }
        const language = (doc.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`
        const titleMap: Record<string, string> = {
          boardManagement: 'Board & Management Shareholding',
          majorShareholders: 'Major Shareholders',
        }
        const display = titleMap[doc.pageType || ''] || doc.title || doc.name || 'Share Information'
        return {
          locations: [
            {
              title: display,
              href: `${prefix}/about/investors/share-information/${doc.slug.current}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'debtFinancing') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Debt Financing',
              href: `${prefix}/about/investors/share-information/debt-financing`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'investors') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc?.title || 'Investors Landing Page',
              href: `${prefix}/about/investors`,
            },
            {
              title: 'IR Contact',
              href: `${prefix}/about/investors/ir-contact`,
            },
            {
              title: 'Company Announcements',
              href: `${prefix}/about/investors/company-announcements`,
            },
            {
              title: 'Shareholder Center – General Meetings',
              href: `${prefix}/about/investors/shareholder-center/general-meetings`,
            },
            {
              title: 'Shareholder Center – Dividends',
              href: `${prefix}/about/investors/shareholder-center/dividends`,
            },
            {
              title: 'Shareholder Center – Analyst Coverage',
              href: `${prefix}/about/investors/shareholder-center/analyst-coverage`,
            },
            {
              title: 'Shareholder Center – Share Registrar and Advisors',
              href: `${prefix}/about/investors/shareholder-center/share-registrar-and-advisors`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'sustainabilityModule') {
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id && defined(slug.current)][0]{slug,title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      slug: { current: string }
      title: string | null
      language: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc?.slug?.current) {
          return {
            message: 'Missing slug',
            tone: 'caution',
          } as DocumentLocationsState
        }

        // Clean slug by removing known prefixes and leading slashes
        const baseSlug = doc.slug.current
          .replace(/^\/?about\/sustainability\//, '')
          .replace(/^\/?sustainability\//, '')
          .replace(/^\//, '')
        const language = doc.language || 'en'

        return {
          locations: [
            {
              title: doc.title || 'Sustainability Module',
              href:
                language === 'en'
                  ? `/about/sustainability/${baseSlug}`
                  : `/${language}/about/sustainability/${baseSlug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'whoWeServe') {
    // Fetch the who we serve document
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{_id,title,"lang": coalesce(__i18n_lang, language)}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      _id: string
      title: string | null
      lang?: string | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc) {
          return {
            message: 'Document not found',
            tone: 'caution',
          }
        }

        const locale = (doc.lang || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`

        return {
          locations: [
            {
              title: doc.title || 'Who We Serve',
              href: `${prefix}/who-we-serve`,
            },
          ],
        }
      }),
    )
  }

  if (params.type === 'insights') {
    // Shared Insights content – link to section pages
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{"lang": coalesce(__i18n_lang, language)}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ lang?: string | null } | null>

    return doc$.pipe(
      map((doc) => {
        const language = (doc?.lang || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`

        const consulting = `${prefix}/consulting`
        const managed = `${prefix}/managed-services`

        return {
          locations: [
            {
              title: 'Events & Webinars (Consulting)',
              href: `${consulting}/resources/events-webinars`,
            },
            {
              title: 'Events & Webinars (Managed Services)',
              href: `${managed}/resources/events-webinars`,
            },
            {
              title: 'Blog (Consulting)',
              href: `${consulting}/resources/blog`,
            },
            {
              title: 'Blog (Managed Services)',
              href: `${managed}/resources/blog`,
            },
            {
              title: 'Resource Library (Consulting)',
              href: `${consulting}/resources/resource-library`,
            },
            {
              title: 'Resource Library (Managed Services)',
              href: `${managed}/resources/resource-library`,
            },

            {
              title: 'Customer Stories (Consulting)',
              href: `${consulting}/customers/customer-stories`,
            },
            {
              title: 'Customer Stories (Managed Services)',
              href: `${managed}/customers/customer-stories`,
            },
            {
              title: 'Customer Stories (Consulting)',
              href: `${consulting}/resources/customer-stories`,
            },
            {
              title: 'Customer Stories (Managed Services)',
              href: `${managed}/resources/customer-stories`,
            },
            {
              title: 'Our Customers (Consulting)',
              href: `${consulting}/customers/our-customers`,
            },
            {
              title: 'Our Customers (Managed Services)',
              href: `${managed}/customers/our-customers`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'pastWebinars') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: 'Past Webinars (Consulting)',
              href: `${prefix}/consulting/resources/events-webinars/past-webinars`,
            },
            {
              title: 'Past Webinars (Managed Services)',
              href: `${prefix}/managed-services/resources/events-webinars/past-webinars`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'pastEvents') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: 'Past Events (Consulting)',
              href: `${prefix}/consulting/resources/events-webinars/past-events`,
            },
            {
              title: 'Past Events (Managed Services)',
              href: `${prefix}/managed-services/resources/events-webinars/past-events`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'webinar') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,slug,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      title?: string
      slug?: { current?: string }
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const slug = doc?.slug?.current

        if (slug) {
          return {
            locations: [
              {
                title: `${doc?.title} (Consulting)`,
                href: `${prefix}/consulting/resources/events-webinars/${slug}`,
              },
              {
                title: `${doc?.title} (Managed Services)`,
                href: `${prefix}/managed-services/resources/events-webinars/${slug}`,
              },
            ],
          } as DocumentLocationsState
        }

        return null
      }),
    )
  }
  if (params.type === 'event') {
    // Event documents → link to events-webinars pages
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,slug,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      title?: string
      slug?: { current?: string }
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const slug = doc?.slug?.current

        if (slug) {
          return {
            locations: [
              {
                title: `${doc?.title} (Consulting)`,
                href: `${prefix}/consulting/resources/events-webinars/${slug}`,
              },
              {
                title: `${doc?.title} (Managed Services)`,
                href: `${prefix}/managed-services/resources/events-webinars/${slug}`,
              },
            ],
          } as DocumentLocationsState
        }

        return {
          message: 'Missing event slug',
          tone: 'caution',
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'resource') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,slug,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      title?: string
      language?: string
      slug?: { current?: string }
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const slug = doc?.slug?.current

        if (slug) {
          return {
            locations: [
              {
                title: `${doc?.title} (Consulting)`,
                href: `${prefix}/consulting/resources/resource-library/${slug}`,
              },
              {
                title: `${doc?.title} (Managed Services)`,
                href: `${prefix}/managed-services/resources/resource-library/${slug}`,
              },
            ],
          } as DocumentLocationsState
        }

        return {
          message: 'Missing resource slug',
          tone: 'caution',
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'person') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{firstName,lastName,slug,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      firstName?: string
      lastName?: string
      slug?: { current?: string }
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const slug = doc?.slug?.current

        if (slug) {
          return {
            locations: [
              {
                title: `${doc?.firstName} ${doc?.lastName}`,
                href: `${prefix}/about/investors/corporate-governance/board-of-directors/${slug}`,
              },
              {
                title: `${doc?.firstName} ${doc?.lastName}`,
                href: `${prefix}/about/investors/corporate-governance/management-team/${slug}`,
              },
            ],
          } as DocumentLocationsState
        }

        return {
          message: 'Missing person slug',
          tone: 'caution',
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'policies') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: 'Privacy Policy',
              href: `${prefix}/about/our-policies/privacy-policy`,
            },
            {
              title: 'Information Security Policy',
              href: `${prefix}/about/our-policies/information-security-policy`,
            },
            {
              title: 'Quality Policy',
              href: `${prefix}/about/our-policies/quality-policy`,
            },
            {
              title: 'Code of Conduct',
              href: `${prefix}/about/our-policies/code-of-conduct`,
            },
            {
              title: 'The Norwegian Transparency Act',
              href: `${prefix}/about/our-policies/the-norwegian-transparency-act`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'newsletter') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Newsletter',
              href: `${prefix}/newsletter`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'youropinionisimportant') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Your Opinion is Important Page',
              href: `${prefix}/your-opinion-is-important-to-us`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'thankYou') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Thank You Page',
              href: `${prefix}/thank-you`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'thankYouforfeedback') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Thank You For Feedback Page',
              href: `${prefix}/thank-you-for-your-feedback`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'getInTouch') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Get In Touch',
              href: `${prefix}/get-in-touch`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'legalnotice') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{ title?: string; language?: string } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        return {
          locations: [
            {
              title: doc?.title || 'Legal Notice',
              href: `${prefix}/legal-notice`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }
  if (params.type === 'client') {
    // Client documents → link to individual customer story pages
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{
                name, 
                language,
                managedServicesSlug,
                consultingSlug
            }`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      name?: string | null
      language?: string | null
      managedServicesSlug?: { current?: string } | null
      consultingSlug?: { current?: string } | null
    } | null>

    return doc$.pipe(
      map((doc) => {
        if (!doc) {
          return {
            message: 'Client document not found',
            tone: 'caution',
          } as DocumentLocationsState
        }

        const language = (doc?.language || 'en').toLowerCase()
        const prefix = language === 'en' ? '' : `/${language}`
        const managedSlug = doc?.managedServicesSlug?.current
        const consultingSlug = doc?.consultingSlug?.current

        const locations = []

        if (managedSlug && managedSlug.trim()) {
          locations.push({
            title: `${doc?.name || 'Client'} (Managed Services)`,
            href: `${prefix}${managedSlug}`,
          })
        }

        if (consultingSlug && consultingSlug.trim()) {
          locations.push({
            title: `${doc?.name || 'Client'} (Consulting)`,
            href: `${prefix}${consultingSlug}`,
          })
        }

        if (locations.length === 0) {
          return {
            message:
              'No customer story slugs found. Please add managedServicesSlug or consultingSlug.',
            tone: 'caution',
          } as DocumentLocationsState
        }

        return {
          locations: locations,
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'location') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{
                location,
                slug
            }`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      location?: string
      slug?: { current?: string }
    } | null>

    return doc$.pipe(
      map((doc) => {
        const rawSlug = doc?.slug?.current || ''
        const cleanSlug = rawSlug.replace(/^offices\//, '')
        if (!cleanSlug) return null
        return {
          locations: [
            {
              title: doc?.location || 'Office Location',
              href: `/offices/${cleanSlug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  if (params.type === 'dynamicPage') {
    if (params.id.startsWith('drafts.')) return null
    const doc$ = context.documentStore.listenQuery(
      `*[_id == $id][0]{title,slug,language}`,
      { id: params.id },
      { perspective: 'previewDrafts' },
    ) as Observable<{
      title?: string
      slug?: { current?: string }
      language?: string
    } | null>

    return doc$.pipe(
      map((doc) => {
        const locale = (doc?.language || 'en').toLowerCase()
        const prefix = locale === 'en' ? '' : `/${locale}`
        const slug = doc?.slug?.current
        if (!slug) return null
        return {
          locations: [
            {
              title: doc?.title || 'Dynamic Page',
              href: `${prefix}/${slug}`,
            },
          ],
        } as DocumentLocationsState
      }),
    )
  }

  return null
}
