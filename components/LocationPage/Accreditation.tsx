import type { Location } from 'lib/types'
import Image from 'next/image'

export default function Accreditation({ accreditations }: Pick<Location, 'accreditations'>) {
  return (
    <div className="grid grid-cols-2 place-items-center gap-x-[40px] gap-y-[24px] laptop:grid-cols-3 desktop:grid-cols-5">
      {accreditations?.map((accreditation, index) => (
        <Image
          key={index}
          src={accreditation.image || ''}
          alt={accreditation.alt || 'Accreditation'}
          width={100}
          height={50}
          sizes="100vw"
          className="accrediation-logos"
          loading="lazy"
        />
      ))}
    </div>
  )
}
