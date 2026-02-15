import { ChevronDownIcon, ChevronUpIcon } from '@sanity/icons'
import classNames from 'classnames'
import type { Menu_V2_Props } from 'lib/types'
import Link from 'next/link'

type Menu_V2_Component_Props = {
  MenuProps: Menu_V2_Props
  setClickedMenu: (clickedMenu: Menu_V2_Props) => void
  previousClickedMenu: Menu_V2_Props | undefined
  setIsSubMenuOpen: (value: boolean) => void
  isSubMenuOpen: boolean
  path: string | null
}

type MenuWithSubMenuProps = {
  MenuProps: Menu_V2_Props
  setClickedMenu: (clickedMenu: Menu_V2_Props) => void
  setIsSubMenuOpen: (value: boolean) => void
  isSubMenuOpen: boolean
  previousClicked: Menu_V2_Props | undefined
  path: string | null
}

type MenuWithoutSubMenuProps = {
  MenuProps: Menu_V2_Props
  path: string | null
}

// Shared function to normalize title for path matching
const normalizeTitleForPath = (title: string) => {
  // Special case for "Distribution & Products" - remove & to match URL
  if (title.toLowerCase().includes('distribution') && title.includes('&')) {
    return title
      .trim()
      .replace(/&/g, '') // Remove & character for this specific case
      .replace(/([a-z])([A-Z])/g, '$1-$2')
      .replace(/\s+/g, '-')
      .replace(/_+/g, '-')
      .replace(/--+/g, '-')
      .toLowerCase()
  }

  // Default case - keep & character for other titles
  return title
    .trim()
    .replace(/&/g, '&') // Keep & character
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .replace(/_+/g, '-')
    .replace(/--+/g, '-')
    .toLowerCase()
}

export default function Menu_v2(props: Menu_V2_Component_Props) {
  const { path, MenuProps, setClickedMenu, setIsSubMenuOpen, isSubMenuOpen, previousClickedMenu } =
    props

  const { hasSubMenus } = MenuProps

  return (
    <ul className="relative flex items-center">
      {hasSubMenus ? (
        <MenuWithSubMenu
          path={path}
          MenuProps={MenuProps}
          setClickedMenu={setClickedMenu}
          setIsSubMenuOpen={setIsSubMenuOpen}
          isSubMenuOpen={isSubMenuOpen}
          previousClicked={previousClickedMenu}
        />
      ) : (
        <MenuWithoutSubMenu MenuProps={MenuProps} path={path} />
      )}
    </ul>
  )
}

const MenuWithoutSubMenu = (props: MenuWithoutSubMenuProps) => {
  const { MenuProps, path } = props
  const { title, pageUrl } = MenuProps

  const cleanedPageUrl = `/${(pageUrl || '').replace(/^\/+/, '')}`
  const isActive = path === cleanedPageUrl

  return (
    <li
      className={classNames({
        'border-b-2 border-main_text': isActive,
        'flex cursor-pointer items-center': true,
      })}
    >
      <Link
        href={cleanedPageUrl}
        className={classNames(
          'cursor-pointer text-[clamp(1rem,1vw,1.0625rem)] desktop:text-[clamp(0.75rem,1vw,1.0625rem)] large:text-[clamp(1rem,1vw,1.0625rem)]',
          {
            'active-page': isActive,
          },
        )}
        style={{ fontWeight: 600 }}
      >
        {title}
      </Link>
    </li>
  )
}

const MenuWithSubMenu = (props: MenuWithSubMenuProps) => {
  const { MenuProps, setClickedMenu, isSubMenuOpen, previousClicked, path } = props
  const { title } = MenuProps

  const handleClick = () => {
    setClickedMenu(MenuProps)
  }
  return (
    <li
      className={classNames({
        'border-b-2 border-main_text': path && path?.includes(normalizeTitleForPath(title)),
        'flex cursor-pointer items-center': true,
      })}
      onClick={handleClick}
    >
      <p
        className="w-fit text-[clamp(1rem,1vw,1.0625rem)] desktop:text-[clamp(0.75rem,1vw,1.0625rem)] large:text-[clamp(1rem,1vw,1.0625rem)]"
        style={{ fontWeight: 600 }}
      >
        {title}
      </p>
      {isSubMenuOpen && previousClicked === MenuProps ? (
        <ChevronUpIcon className="h-6 w-[40px]" />
      ) : (
        <ChevronDownIcon className="h-6 w-[40px]" />
      )}
    </li>
  )
}
