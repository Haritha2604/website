import Image from 'next/image'
import Link from 'next/link'

export default function TextLink({ href, text }: { href: string; text: string }) {
  return (
    <Link
      href={href}
      className="flex items-baseline gap-4 text-xl text-blue-600 hover:text-blue-700"
    >
      {text}
      <Image src="/svg/arrow_right.svg" width={20} height={10} alt="arrow" className="ro" />
    </Link>
  )
}
