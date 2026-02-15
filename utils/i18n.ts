import { useRouter } from 'next/router'

export type SupportedLocale = 'en' | 'de' | 'pl'

const TRANSLATIONS = {
  read_full_customer_story: {
    en: 'Read full customer story',
    de: 'Komplette Kundenreferenz lesen',
    pl: 'Przeczytaj pełną historię klienta',
  },
  read_all_customer_stories: {
    en: 'Read all customer stories',
    de: 'Alle Kundenreferenzen lesen',
    pl: 'Przeczytaj wszystkie historie klienta',
  },
  customer_stories_from_all_sectors: {
    en: 'Customer stories from all sectors',
    de: 'Kundenreferenzen aus allen Branchen',
    pl: 'Historie klientów ze wszystkich sektorów',
  },
  customer_stories: {
    en: 'Customer stories',
    de: 'Kundenreferenzen',
    pl: 'Historie klientów',
  },
  business_sectors: {
    en: 'Business sectors',
    de: 'Branchen',
    pl: 'Sektory biznesowe',
  },
  sector: {
    en: 'SECTOR',
    de: 'BRANCHE',
    pl: 'SEKTOR',
  },
  employees: {
    en: 'EMPLOYEES',
    de: 'MITARBEITER',
    pl: 'PRACOWNICY',
  },
  location: {
    en: 'LOCATION',
    de: 'STANDORT',
    pl: 'LOKALIZACJA',
  },
  client_since: {
    en: 'CLIENT SINCE',
    de: 'KUNDE SEIT',
    pl: 'KLIENT OD',
  },
  back_to_customer_stories: {
    en: 'Back to customer stories',
    de: 'Zurück zu Kundenreferenzen',
    pl: 'Powrót do historii klientów',
  },
  back_to_events_webinars: {
    en: 'Back to Events & Webinars',
    de: 'Zurück zu Events & Webinars',
    pl: 'Powrót do wydarzeń i webinarów',
  },
  customer_success_spotlight: {
    en: 'Customer Success Spotlight',
    de: 'Ausgewählte Kundenreferenzen',
    pl: 'Historie sukcesów klientów',
  },
  trusted_by_hundreds_of_organisations_globally: {
    en: 'Trusted by hundreds of organisations,',
    de: 'Diese Unternehmen vertrauen uns',
    pl: 'Zaufało nam setki organizacji,',
  },
  view_more_customers: {
    en: 'View more customers',
    de: 'Weitere Kunden ansehen',
    pl: 'Zobacz więcej klientów',
  },
  return_to_homepage: {
    en: 'Return to homepage',
    de: 'Zur Startseite',
    pl: 'Powrót na stronę główną',
  },
  all_news: {
    en: 'All news',
    de: 'Alle News',
    pl: 'Wszystkie aktualności',
  },
  news: {
    en: 'NEWS',
    de: 'NEWS',
    pl: 'AKTUALNOŚCI',
  },
  read_more: {
    en: 'Read more',
    de: 'Mehr erfahren',
    pl: 'Czytaj więcej',
  },
  read_more_about: {
    en: 'Read more about',
    de: 'Mehr erfahren',
    pl: 'Przeczytaj więcej o',
  },
  join_our_team: {
    en: 'Join our team!',
    de: 'Werde Teil unseres Teams!',
    pl: 'Dołącz do naszego zespołu!',
  },
  help_us_revolutionize_how_companies_manage_their_workforce_across_the_world: {
    en: 'Help us revolutionize how companies manage their workforce across the world',
    de: 'Gemeinsam verändern wir, wie Unternehmen weltweit ihre Mitarbeitenden managen',
    pl: 'Pomóż nam zrewolucjonizować sposób, w jaki firmy zarządzają pracownikami na całym świecie',
  },
  open_position: {
    en: 'Open position',
    de: 'Offene Stelle',
    pl: 'Oferta pracy',
  },
  related_content: {
    en: 'RELATED CONTENT',
    de: 'VERWANDTE INHALTE',
    pl: 'POWIĄZANE TREŚCI',
  },
  watch_now: {
    en: 'Watch now',
    de: 'Jetzt ansehen',
    pl: 'Obejrzyj teraz',
  },
  go_to_zalaris_client_page: {
    en: 'Go to Zalaris Client Page',
    de: 'Zur Zalaris Kundenseite',
    pl: 'Przejdź do strony klienta Zalaris',
  },
  get_in_touch: {
    en: 'Get in touch',
    de: 'Kontakt aufnehmen',
    pl: 'Skontaktuj się z nami',
  },
  no_image_available: {
    en: 'No image available',
    de: 'Kein Bild verfügbar',
    pl: 'Brak dostępnego obrazu',
  },
  speakers: {
    en: 'Speakers',
    de: 'Speaker',
    pl: 'Prelegenci',
  },
  back_to_blogs: {
    en: 'Back to Blogs',
    de: 'Zurück zu den Blogs',
    pl: 'Powrót do blogów',
  },
  newer_blog_posts: {
    en: 'Newer Blog Posts',
    de: 'Neuere Blogbeiträge',
    pl: 'Nowsze wpisy na blogu',
  },
  older_blog_posts: {
    en: 'Older Blog Posts',
    de: 'Ältere Blogbeiträge',
    pl: 'Starsze wpisy na blogu',
  },
  back_to_resource_library: {
    en: 'Back to Resource Library',
    de: 'Zurück zur Mediathek',
    pl: 'Powrót do biblioteki zasobów',
  },
  newer_resources: {
    en: 'Newer Resources',
    de: 'Neuere Ressourcen',
    pl: 'Nowsze zasoby',
  },
  older_resources: {
    en: 'Older Resources',
    de: 'Ältere Ressourcen',
    pl: 'Starsze zasoby',
  },
  newer_webinars: {
    en: 'Newer Webinars',
    de: 'Neuere Webinare',
    pl: 'Nowsze webinary',
  },
  older_webinars: {
    en: 'Older Webinars',
    de: 'Ältere Webinare',
    pl: 'Starsze webinary',
  },
  blog_articles_written_by: {
    en: 'Blog articles written by',
    de: 'Blogartikel von',
    pl: 'Artykuły blogowe napisane przez',
  },
  blogs_for: {
    en: 'Blogs for',
    de: 'Blogs für',
    pl: 'Blogi dla',
  },
  resources_for: {
    en: 'Resources for',
    de: 'Ressourcen für',
    pl: 'Zasoby dla',
  },
  this_category: {
    en: 'this category',
    de: 'dieser Kategorie',
    pl: 'tej kategorii',
  },
  filter_by_categories: {
    en: 'Filter by Categories',
    de: 'Nach Kategorien filtern',
    pl: 'Filtruj według kategorii',
  },
  learn_more_about_our_solutions: {
    en: 'Learn more about our Solutions',
    de: 'Mehr über unsere Lösungen erfahren',
    pl: 'Dowiedz się więcej o naszych rozwiązaniach',
  },
  or: {
    en: 'or',
    de: 'oder',
    pl: 'lub',
  },
  phone: {
    en: 'Phone',
    de: 'Telefon',
    pl: 'Telefon',
  },
  fax: {
    en: 'Fax',
    de: 'Fax',
    pl: 'Fax',
  },
  link_to_map: {
    en: 'Link to map',
    de: 'Link zur Karte',
    pl: 'Link do mapy',
  },
  related_articles: {
    en: 'Related Articles',
    de: 'Verwandte Artikel',
    pl: 'Powiązane artykuły',
  },
  back_to_published: {
    en: 'Back to published',
    de: 'Zurück zu den veröffentlichten',
    pl: 'Powrót do opublikowanych',
  },
  download_report: {
    en: 'Download Report',
    de: 'Download Report',
    pl: 'Pobierz raport',
  },
  fill_in_and_press_download_to_access_the_downloadable_file: {
    en: 'Fill in and press download to access the downloadable file!',
    de: 'Formular ausfüllen und Download starten',
    pl: 'Wypełnij i kliknij pobierz, aby uzyskać dostęp do pliku do pobrania',
  },
  view: {
    en: 'View',
    de: 'Ansehen',
    pl: 'Obejrzyj',
  },
  table_of_contents: {
    en: 'Table of Contents',
    de: 'Inhaltsverzeichnis',
    pl: 'Spis treści',
  },
} as const

export type TranslationKey = keyof typeof TRANSLATIONS

export function normalizeLocale(input?: string): SupportedLocale {
  if (!input) return 'en'
  const lower = input.toLowerCase()
  if (lower.startsWith('de')) return 'de'
  if (lower.startsWith('pl')) return 'pl'
  return 'en'
}

export function t(key: TranslationKey, locale?: string): string {
  const loc = normalizeLocale(locale) as SupportedLocale
  const entry = TRANSLATIONS[key]
  return (entry[loc] || entry.en) as string
}

export function useI18n() {
  const router = useRouter()
  const asPath = router?.asPath || ''
  const derivedFromPath = asPath.startsWith('/de/')
    ? 'de'
    : asPath.startsWith('/pl/')
      ? 'pl'
      : undefined
  const locale = (router?.locale as string) || derivedFromPath || 'en'
  return {
    locale: normalizeLocale(locale),
    t: (key: TranslationKey) => t(key, locale),
  }
}
