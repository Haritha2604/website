import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from '@/utils/i18n'

type CtaButtonProps = {
  name: 'contact_sales' | 'newsletter'
  url: string
}

export default function CtaButton({ name, url }: CtaButtonProps) {
  const { locale } = useI18n() // get current language (e.g., 'en', 'de', 'pl')

  // choose image based on language and button type
  const getImageSrc = () => {
    if (locale === 'de') {
      return name === 'contact_sales' ? '/icons/Kontakt_cta4.svg' : '/icons/newsletter_cta.svg'
    }

    if (locale === 'pl') {
      return name === 'contact_sales' ? '/icons/Kontakt_cta4.svg' : '/icons/newsletter_cta.svg'
    }

    // default (for en and others)
    return name === 'contact_sales' ? '/icons/contact_us_cta.svg' : '/icons/newsletter_cta.svg'
  }

  return (
    <Link href={url}>
      <Image
        src={getImageSrc()}
        alt="cta button"
        width={60}
        height={60}
        fetchPriority="high"
        loading="eager"
      />
    </Link>
  )
}
