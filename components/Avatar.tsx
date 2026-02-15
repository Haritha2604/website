import { urlForImage } from 'lib/sanity.image'
import type { Person } from 'lib/types'
import Image from 'next/image'

export default function Avatar(
  props: Pick<Person, 'firstName' | 'lastName' | 'middleName' | 'picture'>,
) {
  const { firstName, middleName, lastName, picture } = props

  const fullName = firstName + ' ' + middleName + ' ' + lastName

  return (
    <div className="flex items-center">
      <div className="relative mr-4 h-12 w-12">
        <Image
          src={
            picture?.asset?._ref
              ? urlForImage(picture).height(96).width(96).fit('crop').url()
              : 'https://source.unsplash.com/96x96/?face'
          }
          className="rounded-full"
          height={96}
          width={96}
          alt={firstName}
        />
      </div>
      <h3 className="text-xl font-bold">{fullName}</h3>
    </div>
  )
}
