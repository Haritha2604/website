import classNames from 'classnames'
import { isExternalUrl } from 'lib/externalUrl'
import Link from 'next/link'

const styles = {
  menu: 'cursor-pointer py-[12px] w-max text-[clamp(0.75rem,0.9vw,0.8125rem)] large:min-w-fit',
}

export default function GlobalMenu({
  title,
  pageUrl,
  hasSubMenus,
  mainMenuLandingPage,
  subMenus,
}: any) {
  const isExternal = isExternalUrl(pageUrl)

  return (
    <>
      <Link
        key={title}
        href={pageUrl || mainMenuLandingPage?.pageUrl || '/'}
        id="menuWithSubMenu"
        className={classNames([styles.menu])}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {title}
      </Link>
    </>
  )
}
