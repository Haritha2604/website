'use client'

import { ChevronDownIcon, ChevronUpIcon } from '@sanity/icons'
import classNames from 'classnames'
import usePageType from 'hooks/usePageType'
import { isExternalUrl } from 'lib/externalUrl'
import { Menu_V2_Props, MenuWithoutSubMenusType, Navigation_V2, SubMenu_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import useMenuOpen from '@/hooks/useMenuOpen'

type HeaderProps = {
  logos: {
    corporateLogoUrl: string
    outsourcingLogoUrl: string
    consultingLogoUrl: string
  }
}

type MenuContainerProps = {
  clickedMenus: Menu_V2_Props[]
  globalMenus: MenuWithoutSubMenusType[]
  languages: string[]
  showLanguage: boolean
  section: any // The current section (outsourcing, consulting, etc.)
}

type SubMenuContainerProps = {
  subMenus: SubMenu_V2[]
  mainMenuLandingPage?: { pageUrl?: string; title?: string }
  isCorporate: boolean
}

type SecondarySubMenuContainerProps = {
  subMenu: SubMenu_V2 | undefined
  mainMenuLandingPage?: { pageUrl?: string; title?: string }
  isCorporate: boolean
}

export default function NavbarContainer(props: Navigation_V2) {
  const { isMenuOpen } = useMenuOpen()
  return (
    <div className="fixed left-0 top-0 z-50 w-full bg-white desktop:hidden">
      <Header logos={props.logos} />
      {isMenuOpen && <NavContainer navbarProps={props} />}
    </div>
  )
}

const Header = (props: HeaderProps) => {
  const { isCorporate, isManagedServices, isConsulting, isWhoWeServe } = usePageType()
  const { corporateLogoUrl, outsourcingLogoUrl, consultingLogoUrl } = props.logos
  const { isMenuOpen, toggleMenu } = useMenuOpen()

  return (
    <div className="flex h-[68px] items-center justify-between px-[18px] py-[19px]">
      <Link
        href={
          isWhoWeServe
            ? '/who-we-serve'
            : isManagedServices
              ? '/managed-services'
              : isConsulting
                ? '/consulting'
                : '/'
        }
        passHref
      >
        <Image
          src={
            isCorporate || isWhoWeServe
              ? corporateLogoUrl
              : isManagedServices
                ? outsourcingLogoUrl
                : consultingLogoUrl
          }
          alt="logos"
          width={143}
          height={30}
          className="cursor-pointer"
        />
      </Link>
      <Image
        src={isMenuOpen ? '/icons/close.svg' : '/icons/HamBurger_Menu.svg'}
        alt="menu"
        width={19}
        height={19}
        className="cursor-pointer"
        onClick={toggleMenu}
      />
    </div>
  )
}

interface NavContainerProps {
  navbarProps: Navigation_V2
}

const NavContainer = ({ navbarProps }: NavContainerProps) => {
  const { toggleMenu } = useMenuOpen()
  const { whoWeServe, corporate, consulting, outsourcing, globalMenu, languages } = navbarProps
  const [clickedMenu, setClickedMenu] = useState<Menu_V2_Props[] | undefined>(undefined)
  const style = {
    container:
      'flex flex-col items-start justify-start bg-white w-full h-[92%] fixed bottom-[-5px] left-0 z-50 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100',
    list: 'flex flex-col items-center justify-center  w-full',
    item: 'text-[18px] flex flex-col items-start justify-start w-full h-full',
    itemTitle: 'text-[16px] flex items-center justify-between w-full h-full px-[16px] py-[15px]',
  }
  const sections = [outsourcing, consulting, whoWeServe, corporate]

  // Helper function to get section-specific href
  const getSectionHref = (section: any) => {
    if (section === corporate) return '/'
    if (section === outsourcing) return '/managed-services'
    if (section === consulting) return '/consulting'
    if (section === whoWeServe) return '/who-we-serve'
    return '/'
  }

  return (
    <div className={style.container}>
      <ul className={style.list}>
        {sections.map((section) => (
          <li key={section.title} className={style.item} style={{ backgroundColor: '#F3FBFF' }}>
            <div
              className={style.itemTitle}
              onClick={() =>
                setClickedMenu(clickedMenu === section.menus ? undefined : section.menus)
              }
              style={{
                color: clickedMenu === section.menus ? '#004F9E' : '#575756',
                fontWeight: 500,
              }}
            >
              {section.title}
              {clickedMenu === section.menus ? (
                <ChevronUpIcon className="h-[32px] w-[48px]" />
              ) : (
                <ChevronDownIcon className="h-[32px] w-[48px]" />
              )}
            </div>
            {clickedMenu === section.menus && (
              <div className="flex h-full w-full flex-col items-start justify-start bg-white">
                <Link
                  href={getSectionHref(section)}
                  passHref
                  className="cursor-pointer"
                  onClick={() => toggleMenu()}
                >
                  <h2
                    className="flex items-center gap-[14px] px-[16px] py-[15px] pt-[15px] text-[16px]"
                    style={{
                      fontWeight: 600,
                      color: '#004F9E',
                    }}
                  >
                    {section.title + ' Overview'}
                    <Image src="/icons/long_right_arrow.svg" alt="arrow" width={14} height={14} />
                  </h2>
                </Link>

                <MenuContainer
                  clickedMenus={section.menus}
                  globalMenus={
                    section === corporate
                      ? globalMenu.corporateGlobalMenus
                      : section === outsourcing
                        ? globalMenu.outsourcingGlobalMenus
                        : section === consulting
                          ? globalMenu.consultingGlobalMenus
                          : []
                  }
                  languages={languages}
                  showLanguage={section === outsourcing || section === consulting}
                  section={section}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const MenuContainer = ({
  clickedMenus,
  globalMenus,
  showLanguage,
  languages,
  section,
}: MenuContainerProps) => {
  const [clickedMenu, setClickedMenu] = useState<Menu_V2_Props | undefined>(undefined)
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0])
  const [clickedGlobalMenus, setClickedGlobalMenus] = useState<any[]>([])
  const { toggleMenu } = useMenuOpen()

  // Determine if current section is corporate
  const isCorporate =
    section.title.toLowerCase().includes('corporate') ||
    section.title.toLowerCase().includes('about')

  return (
    <div className="flex h-full w-full flex-col items-start justify-start bg-white">
      <ul
        className={classNames('flex w-full flex-col items-center justify-center gap-[15px]')}
        id="clickedMenus"
      >
        {clickedMenus.map((menu) => (
          <li
            key={menu.title}
            className="h-full w-full cursor-pointer px-[16px] py-[15px] text-[16px]"
            style={{ fontWeight: 400 }}
          >
            {menu.hasSubMenus ? (
              <div>
                <p
                  className="flex items-center justify-between"
                  onClick={() => setClickedMenu(clickedMenu === menu ? undefined : menu)}
                  style={{ fontWeight: 500 }}
                >
                  {menu.title}
                  {clickedMenu === menu ? (
                    <ChevronUpIcon className="h-[32px] w-[48px]" />
                  ) : (
                    <ChevronDownIcon className="h-[32px] w-[48px]" />
                  )}
                </p>
                {clickedMenu?.title === menu.title && (
                  <div className="mt-[15px] px-[32px]">
                    {menu.hasMainMenuLandingPage && menu.mainMenuLandingPage && (
                      <Link
                        href={`/${menu.mainMenuLandingPage.pageUrl || ''}`}
                        passHref
                        className="my-[15px] flex cursor-pointer items-center gap-[14px]"
                        onClick={() => toggleMenu()}
                      >
                        <h3
                          className="text-[16px]"
                          style={{
                            fontWeight: 400,
                          }}
                        >
                          {menu.mainMenuLandingPage.title}
                        </h3>
                        <Image
                          src="/icons/long_right_arrow.svg"
                          alt="arrow"
                          width={14}
                          height={14}
                        />
                      </Link>
                    )}
                    <SubMenusContainer
                      subMenus={menu.subMenus}
                      mainMenuLandingPage={menu.mainMenuLandingPage}
                      isCorporate={isCorporate}
                    />
                  </div>
                )}
              </div>
            ) : (
              <Link
                onClick={() => toggleMenu()}
                href={`/${menu.pageUrl || ''}`.replace(/^\/+/, '/')}
                passHref
              >
                {menu.title}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <ul
        className="flex w-full flex-col items-center justify-center"
        style={{ borderTop: '1px solid #E5E5E5' }}
      >
        {globalMenus.map((menu) => (
          <li key={menu.title} className="w-full">
            {menu.hasSubMenus && menu.subMenus && menu.subMenus.length > 0 ? (
              <div className="w-full">
                <div
                  className="flex cursor-pointer items-center justify-between px-[16px] py-[15px]"
                  onClick={() => {
                    // Toggle submenu for this specific menu
                    setClickedGlobalMenus((prev: any[]) =>
                      prev.includes(menu) ? prev.filter((m: any) => m !== menu) : [...prev, menu],
                    )
                  }}
                >
                  <span
                    className="text-[16px]"
                    style={{
                      fontWeight: 400,
                    }}
                  >
                    {menu.title}
                  </span>
                  {clickedGlobalMenus.includes(menu) ? (
                    <ChevronUpIcon className="h-[32px] w-[48px]" />
                  ) : (
                    <ChevronDownIcon className="h-[32px] w-[48px]" />
                  )}
                </div>

                {clickedGlobalMenus.includes(menu) && (
                  <div>
                    {menu.subMenus.map((subMenu, index) => (
                      <Link
                        key={index}
                        href={subMenu.pageUrl || '/'}
                        className="mb-[10px] flex cursor-pointer items-center gap-[14px] px-[32px]"
                        onClick={() => toggleMenu()}
                      >
                        <h3
                          className="text-[13px]"
                          style={{
                            fontWeight: 400,
                          }}
                        >
                          {subMenu.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={menu.pageUrl || '/'}
                passHref
                className="block cursor-pointer px-[16px] py-[15px] text-[13px]"
                style={{ fontWeight: 400, color: '#575756' }}
                onClick={() => toggleMenu()}
              >
                {menu.title}
              </Link>
            )}
          </li>
        ))}
      </ul>

      {showLanguage && (
        <ul className="flex w-full flex-col items-center justify-center pb-[15px]">
          <li className="h-full w-full px-[12px]">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="cursor-pointer text-[13px]"
              style={{
                fontWeight: '400',
                color: '#575756',
                border: 'none',
                backgroundColor: 'transparent',
              }}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </li>
        </ul>
      )}
    </div>
  )
}

const SubMenusContainer = ({
  subMenus,
  mainMenuLandingPage,
  isCorporate,
}: SubMenuContainerProps) => {
  const [clickedSubMenu, setClickedSubMenu] = useState<SubMenu_V2>()
  const { toggleMenu } = useMenuOpen()

  return (
    <div className="flex h-full w-full flex-col items-start justify-start bg-white">
      <ul className="flex w-full flex-col items-center justify-center">
        {subMenus.map((subMenu) => (
          <li key={subMenu.title} className="w-full cursor-pointer py-[15px]">
            {subMenu.hasSecondarySubMenus ? (
              <>
                {/* <div
                                    className="flex items-center justify-between text-[16px] cursor-pointer"
                                    onClick={() =>
                                        setClickedSubMenu(
                                            clickedSubMenu === subMenu
                                                ? undefined
                                                : subMenu,
                                        )
                                    }
                                    style={{ fontWeight: 400 }}
                                >
                                    <Link
                                        href={
                                            isCorporate
                                                ? `/${subMenu.pageUrl || ''}`.replace(
                                                      /^\/+/,
                                                      '/',
                                                  )
                                                : `/${mainMenuLandingPage?.pageUrl || ''}/${subMenu?.pageUrl || ''}`.replace(
                                                      /^\/+/,
                                                      '/',
                                                  )
                                        }
                                        passHref
                                        className="text-[16px]"
                                        style={{ fontWeight: 400 }}
                                        onClick={() => toggleMenu()}
                                    >
                                        {subMenu.title}
                                    </Link>
                                    {clickedSubMenu === subMenu ? (
                                        <ChevronUpIcon className="w-[48px] h-[32px]" />
                                    ) : (
                                        <ChevronDownIcon className="w-[48px] h-[32px]" />
                                    )}
                                </div> */}
                <div
                  className="flex cursor-pointer items-center justify-between text-[16px]"
                  style={{ fontWeight: 400 }}
                >
                  <button
                    type="button"
                    aria-label={clickedSubMenu === subMenu ? 'Collapse submenu' : 'Expand submenu'}
                    aria-expanded={clickedSubMenu === subMenu}
                    onClick={(e) => {
                      e.stopPropagation()
                      e.preventDefault()
                      setClickedSubMenu(clickedSubMenu === subMenu ? undefined : subMenu)
                    }}
                    className="/* full row width */ /* comfortable touch target */ /* remove default button bg */ flex w-full items-center justify-between gap-3 rounded-lg bg-transparent px-4 py-3 text-[16px] font-normal text-zinc-900 hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:bg-zinc-100"
                  >
                    <span className="truncate">{subMenu.title}</span>
                    {clickedSubMenu === subMenu ? (
                      <ChevronUpIcon className="h-6 w-6 shrink-0" />
                    ) : (
                      <ChevronDownIcon className="h-6 w-6 shrink-0" />
                    )}
                  </button>
                </div>
                {clickedSubMenu === subMenu && (
                  <SecondarySubMenusContainer
                    subMenu={clickedSubMenu}
                    mainMenuLandingPage={mainMenuLandingPage}
                    isCorporate={isCorporate}
                  />
                )}
              </>
            ) : (
              <Link
                href={
                  isCorporate
                    ? `/${subMenu.pageUrl || ''}`.replace(/^\/+/, '/')
                    : `/${mainMenuLandingPage?.pageUrl || ''}/${subMenu?.pageUrl || ''}`.replace(
                        /^\/+/,
                        '/',
                      )
                }
                passHref
                className="cursor-pointer text-[16px]"
                style={{ fontWeight: 400 }}
                onClick={() => toggleMenu()}
              >
                {subMenu.title}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

const SecondarySubMenusContainer = ({
  subMenu,
  mainMenuLandingPage,
  isCorporate,
}: SecondarySubMenuContainerProps) => {
  const { toggleMenu } = useMenuOpen()

  return (
    <div>
      {subMenu?.header && (
        <h4
          className="mt-[15px] px-[14px] text-[16px] uppercase"
          style={{ fontWeight: 500, color: '#004F9E' }}
        >
          {subMenu.header}
        </h4>
      )}
      <ul className="flex w-full flex-col items-center justify-center pl-5">
        {subMenu?.hasSubMenuLandingPage && subMenu.subMenuLandingPage && (
          <li className="h-full w-full px-[16px] py-[15px]">
            <Link
              href={
                isCorporate
                  ? subMenu.subMenuLandingPage.pageUrl || ''
                  : `/${mainMenuLandingPage?.pageUrl || ''}/${subMenu.subMenuLandingPage.pageUrl || ''}`
              }
              passHref
              className="cursor-pointer text-[14px]"
              style={{ color: '#004F9E', fontWeight: 500 }}
              onClick={() => toggleMenu()}
            >
              {subMenu.subMenuLandingPage.title}
            </Link>
          </li>
        )}
        {subMenu?.secondarySubMenus.map((item) => (
          <li key={item.title} className="h-full w-full px-[16px] py-[15px]">
            <Link
              href={
                isCorporate
                  ? item.pageUrl || ''
                  : `/${mainMenuLandingPage?.pageUrl}/${subMenu?.subMenuLandingPage?.pageUrl}/${item.pageUrl}` ||
                    ''
              }
              {...(isExternalUrl(
                isCorporate
                  ? item.pageUrl
                  : `/${mainMenuLandingPage?.pageUrl}/${subMenu?.subMenuLandingPage?.pageUrl}/${item.pageUrl}` ||
                      '',
              )
                ? {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {})}
              passHref
              className="cursor-pointer text-[16px]"
              style={{ fontWeight: 400 }}
              onClick={() => toggleMenu()}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
