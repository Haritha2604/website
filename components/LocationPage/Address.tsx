import Link from 'next/link'
import { useI18n } from '@/utils/i18n'

interface AddressProps {
  address: {
    address1: string
    address2: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  addressType: string
  title?: string
  phone?: string
  fax?: string
  mapLink?: string
}

export default function Address({ address, addressType, fax, phone, mapLink }: AddressProps) {
  const { address1, address2, city, state, zipCode, country } = address
  const { t } = useI18n()
  return (
    <div className="flex w-full flex-col [&:not(:last-child)]:mb-[30px]">
      <h3 className="body_1_regular mb-1 font-bold">{addressType}</h3>
      <div className="mb-4">
        <p className="mb-1">{address1} </p>
        <p className="mb-1">
          {address2}
          {''}
          {zipCode}
          {zipCode ? ', ' : ''}
          {''}
          {city}
        </p>
        <p>
          {state}
          {''}
          {country}
        </p>
      </div>
      <div className="mb-4 flex flex-col">
        {phone && (
          <div className="mb-1 flex">
            <span className="w-[60px] font-bold">{t('phone')}:</span>
            <a href={`tel:${phone}`}>{phone}</a>
          </div>
        )}
        {fax && (
          <div className="mb-1 flex">
            <span className="w-[60px] font-bold">{t('fax')}:</span>
            <span>{fax}</span>
          </div>
        )}
      </div>

      {mapLink && (
        <Link href={mapLink} className="text-blue-500 underline">
          {t('link_to_map')}
        </Link>
      )}
    </div>
  )
}
