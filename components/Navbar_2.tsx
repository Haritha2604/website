'use client'

import { ChevronDownIcon, ChevronRightIcon, ChevronUpIcon } from '@sanity/icons'
import classNames from 'classnames'
import usePageType from 'hooks/usePageType'
import { isExternalUrl } from 'lib/externalUrl'
import type { Menu_V2_Props, Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'

import { SubMenu_V2 } from '../lib/types'
import Button from './Button'
import GlobalMenu from './GlobalMenu'
import Menu_v2 from './Menu_v2'
import MobileNavbar_v2 from './MobileNavBar_V2'

const styles = {
  largeViewWidth: 'hidden desktop:fixed desktop:block top-0 left-0 z-[1000]',
  backContainer: 'fixed bg-white shadow-sm w-full',
  container:
    'max-w-[1511px] m-auto large:px-[35px] tab:px-[50px] desktop:pl-[25px] desktop:pr-[25px] mobile:px-[20px]',
  leftSection: {
    container: '',
    logo: {
      src: '/logo/logo_main.svg',
      width: 159,
      height: 33,
    },
  },
  rightSection: {
    globalMenu: {
      container: 'flex justify-end w-full gap-[35px]',
      menu: 'flex items-center text-[13px]',
    },
    secondaryMenu: {
      container: '',
      menu: 'flex items-center text-main_text',
    },
  },
  languagesContainer: 'flex flex-col items-center gap-2',
  selectedLanguage: 'text-[13px] text-main_text flex gap-[5px] items-center',
  switchWebsiteButton: {
    corporate:
      'flex justify-center items-center text-[13px] bg-[#22B1E6] text-white hover:bg-[#006489] rounded-[8px] py-[16px] w-[88px] h-[26px]',
    outsourcing:
      'flex justify-center items-center text-[13px] bg-[#004F9E] text-white hover:bg-[#17245F] rounded-[8px] py-[16px] w-[88px] h-[26px]',
    consulting:
      'flex justify-center items-center text-[13px] bg-sap_yellow text-black hover:bg-[#AA7900] rounded-[8px] py-[16px] w-[88px] h-[26px]',
  },
  languageSubmenuContainer:
    'fixed w-[990px] flex gap-[32px] border-[1px] left-[530px] px-[43px] py-[41px] shadow-sm z-10 top-[95px] bg-white',
}
type Callback = () => void

const listeners = new Set<Callback>()

function subscribe(fn: Callback) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function emitRouteChange() {
  listeners.forEach((fn) => fn())
}

function patchHistoryMethod(type: 'pushState' | 'replaceState') {
  const original = history[type]
  return function (
    this: History,
    ...args: [data: any, unused: string, url?: string | URL | null | undefined]
  ) {
    const result = original.apply(this, args)
    emitRouteChange()
    return result
  }
}
function startListeningToRoutes() {
  window.addEventListener('popstate', emitRouteChange)
  history.pushState = patchHistoryMethod('pushState')
  history.replaceState = patchHistoryMethod('replaceState')
}

function stripSlashes(str: string) {
  return str.replace(/^\/+|\/+$/g, '')
}

export default function Navbar2(props: Navigation_V2) {
  const pathname = usePathname()
  const [clickedMenu, setClickedMenu] = useState<Menu_V2_Props>()
  const [isSubmenuOpen, setIsSubMenuOpen] = useState<boolean>(false)
  const { isCorporate, isManagedServices, isConsulting, isWhoWeServe } = usePageType()
  const { outsourcing, consulting, corporate, logos, whoWeServe } = props

  const [lastPath, setLastPath] = useState(
    typeof window !== 'undefined' ? window.location.pathname : '',
  )
  const [isCorporateSecondaryMenuOpen, setIsCorporateSecondaryMenuOpen] = useState(false)
  const [isSubmenuVisible, setIsSubmenuVisible] = useState(false)
  const [lastSelectedMenu, setLastSelectedMenu] = useState<string | undefined>(undefined)

  // Handler for menu clicks: close if same route, open if different
  const handleMenuClick = (menu: Menu_V2_Props) => {
    const normalizedPath = stripSlashes(pathname?.toLowerCase() || '')
    const normalizedMenuUrl = stripSlashes((menu.pageUrl || menu.title || '').toLowerCase())

    // If the menu is already open, close it if the same menu is clicked
    if (clickedMenu === menu && isSubmenuOpen) {
      setIsSubMenuOpen(false)
      setClickedMenu(undefined)
    }
    // If the current path matches the menu's URL, also close it (toggle)
    else if (normalizedPath === normalizedMenuUrl) {
      setIsSubMenuOpen(false)
      setClickedMenu(undefined)
    }
    // Otherwise, open the menu
    else {
      setClickedMenu(menu)
      setIsSubMenuOpen(true)
      setLastSelectedMenu(menu.title)
    }
  }

  if (typeof window !== 'undefined') {
    subscribe(() => {
      const newPath = window.location.pathname
      if (newPath !== lastPath) {
        setIsSubMenuOpen(false)
        setIsSubmenuVisible(false)
        setClickedMenu(undefined)
        setLastPath(newPath)

        window.dispatchEvent(new CustomEvent('hide-overlay-video'))
      }
    })
  }
  //Hello
  useEffect(() => {
    startListeningToRoutes()
  }, [])

  useEffect(() => {
    const event = new CustomEvent('toggle-blur', {
      detail: { blurred: isSubmenuOpen },
    })
    window.dispatchEvent(event)

    return () => {
      const cleanupEvent = new CustomEvent('toggle-blur', {
        detail: { blurred: false },
      })
      window.dispatchEvent(cleanupEvent)
    }
  }, [isSubmenuOpen])

  useEffect(() => {
    if (pathname && pathname.startsWith('/about')) {
      setIsCorporateSecondaryMenuOpen(true)
    }
  }, [pathname])

  useEffect(() => {
    if (isSubmenuOpen) {
      setIsSubmenuVisible(true)
    } else {
      setIsSubmenuVisible(false)
    }
  }, [isSubmenuOpen])
  const closeMenu = () => {
    setIsSubMenuOpen(false)
    setClickedMenu(undefined)
  }

  return (
    <div className="relative">
      <div className={styles.largeViewWidth}>
        <div className={styles.backContainer}>
          <div
            className={classNames({
              [styles.container]: true,
              'items-start py-[8px]': true,
              'grid grid-cols-[12%_74%_14%] large:grid-cols-[12%_68%_20%]': !isCorporate,
              'grid grid-cols-[12%_56%_32%] large:grid-cols-[12%_56%_32%]': isCorporate,
            })}
          >
            <Link
              className="mr-[46px] flex h-[36px] w-[160px] items-center pt-[12px]"
              href={
                isWhoWeServe
                  ? '/who-we-serve'
                  : isManagedServices
                    ? '/managed-services'
                    : isConsulting
                      ? '/consulting'
                      : '/'
              }
              onClick={() => {
                setClickedMenu(undefined)
                setIsSubMenuOpen(false)
              }}
            >
              <Image
                src={
                  isCorporate || isWhoWeServe
                    ? logos?.corporateLogoUrl
                    : isManagedServices
                      ? logos?.outsourcingLogoUrl
                      : logos?.consultingLogoUrl
                }
                width={160}
                height={36}
                alt="logo"
                loading="eager"
                fetchPriority="high"
                className="w-fit"
              />
            </Link>
            <div className="relative ml-[60px] large:ml-[46px]">
              <SecondaryMenusTitleContainer
                navbar={props}
                isCorporateSecondaryMenuOpen={isCorporateSecondaryMenuOpen}
                setIsCorporateSecondaryMenuOpen={setIsCorporateSecondaryMenuOpen}
              />
              <div
                className={classNames({
                  'w-full bg-white': true,
                })}
              >
                <ul
                  className={classNames({
                    'flex w-full min-w-max items-center gap-[28px] extraLarge:gap-[46px]': true,
                  })}
                >
                  {/* corporate */}
                  {isCorporate &&
                    isCorporateSecondaryMenuOpen &&
                    corporate &&
                    corporate.menus.map((menu) => (
                      <li
                        key={menu.title}
                        className={classNames({
                          [styles.rightSection.secondaryMenu.menu]: true,
                        })}
                      >
                        <Menu_v2
                          path={pathname}
                          MenuProps={menu}
                          previousClickedMenu={clickedMenu}
                          setClickedMenu={handleMenuClick}
                          setIsSubMenuOpen={setIsSubMenuOpen}
                          isSubMenuOpen={isSubmenuOpen}
                        />
                      </li>
                    ))}

                  {isConsulting &&
                    consulting &&
                    consulting.menus.map((menu) => (
                      <li key={menu.title} className="flex items-center gap-[46px]">
                        <Menu_v2
                          path={pathname}
                          MenuProps={menu}
                          previousClickedMenu={clickedMenu}
                          setClickedMenu={handleMenuClick}
                          setIsSubMenuOpen={setIsSubMenuOpen}
                          isSubMenuOpen={isSubmenuOpen}
                        />
                      </li>
                    ))}
                  {/* Outsourcing */}
                  {isManagedServices &&
                    outsourcing &&
                    outsourcing.menus.map((menu) => (
                      <li key={menu.title} className={styles.rightSection.secondaryMenu.menu}>
                        <Menu_v2
                          path={pathname}
                          MenuProps={menu}
                          previousClickedMenu={clickedMenu}
                          setClickedMenu={handleMenuClick}
                          setIsSubMenuOpen={setIsSubMenuOpen}
                          isSubMenuOpen={isSubmenuOpen}
                        />
                      </li>
                    ))}
                  {isWhoWeServe &&
                    whoWeServe &&
                    whoWeServe.menus.map((menu) => (
                      <li key={menu.title} className={styles.rightSection.secondaryMenu.menu}>
                        <Menu_v2
                          path={pathname}
                          MenuProps={menu}
                          previousClickedMenu={clickedMenu}
                          setClickedMenu={handleMenuClick}
                          setIsSubMenuOpen={setIsSubMenuOpen}
                          isSubMenuOpen={isSubmenuOpen}
                        />
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <GlobalMenuContainer {...props} />
          </div>
        </div>
        {isSubmenuVisible && (
          <SubMenusContainer
            clickedMenu={clickedMenu}
            closeMenu={closeMenu}
            lastSelectedMenu={lastSelectedMenu}
            setLastSelectedMenu={setLastSelectedMenu}
          />
        )}
      </div>

      <MobileNavbar_v2 {...props} />
    </div>
  )
}

const SubMenusContainer = ({
  clickedMenu,
  closeMenu,
  lastSelectedMenu,
  setLastSelectedMenu,
}: {
  clickedMenu: Menu_V2_Props | undefined
  closeMenu: () => void
  lastSelectedMenu: string | undefined
  setLastSelectedMenu: (value: string) => void
}) => {
  const [isSecondarySubMenuOpen, setIsSecondarySubMenuOpen] = useState(false)
  const [clickedSubMenu, setClickedSubMenu] = useState<SubMenu_V2 | undefined>(undefined)
  const { isCorporate, isManagedServices, isConsulting, isWhoWeServe } = usePageType()
  const [isVideoVisible, setIsVideoVisible] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const handler = () => {
      setIsVideoVisible(false)
      videoRef.current?.pause?.()
    }

    window.addEventListener('hide-overlay-video', handler)
    return () => window.removeEventListener('hide-overlay-video', handler)
  }, [])

  const submenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (submenuRef.current && !submenuRef.current.contains(event.target as Node)) {
        closeMenu()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [closeMenu])

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  const {
    message,
    featuredResources,
    featuredWebcast,
    subMenus,
    hasMainMenuLandingPage,
    mainMenuLandingPage,
  } = clickedMenu || {}

  // Helper function to create clean URL paths from titles

  return (
    <div ref={submenuRef} className="left-0 top-0 z-50 w-screen bg-white shadow-sm">
      <div className="m-auto flex h-full max-w-[1511px] gap-[20px] pl-[105px]">
        <ul id="leftSide" className="flex h-full w-[26%] flex-col gap-[1px] pb-[40px] pt-[143px]">
          {hasMainMenuLandingPage && mainMenuLandingPage && (
            <li className="mb-[14px] cursor-pointer py-[14] text-[17px]">
              <Link
                href={`/${mainMenuLandingPage.pageUrl || ''}`}
                className="menuTitle group flex flex-row items-center gap-[12px] px-[10px] text-[#52585C]"
                onClick={closeMenu}
              >
                {mainMenuLandingPage.title}
                <Image
                  src="/icons/long_right_arrow.svg"
                  width="20"
                  height="10"
                  alt="arrow"
                  className="ease inline-block transition-transform duration-300 group-hover:translate-x-2"
                />{' '}
              </Link>
            </li>
          )}
          {subMenus &&
            subMenus.map((subMenu, _i) => (
              <>
                {subMenu.header && (
                  <li
                    key={subMenu.header}
                    className="px-[10px] pt-[20px] text-[14px] capitalize text-[#004F9E]"
                  >
                    {subMenu.header}
                  </li>
                )}
                <li key={subMenu.title}>
                  {subMenu.hasSecondarySubMenus &&
                  subMenu.secondarySubMenus &&
                  subMenu.secondarySubMenus.length > 0 ? (
                    <button
                      type="button"
                      className={classNames(
                        'block flex w-full cursor-pointer items-center justify-between gap-[10px] px-[10px] py-[14px] text-[17px] hover:bg-gray-200',
                        {
                          'bg-gray-200': lastSelectedMenu === subMenu.title,
                        },
                      )}
                      onClick={() => {
                        setIsSecondarySubMenuOpen((prev) => !prev)
                        setClickedSubMenu(subMenu)
                        setLastSelectedMenu(subMenu.title)
                      }}
                    >
                      <span className="truncate">{subMenu.title}</span>
                      <ChevronRightIcon className="ml-2 shrink-0" />
                    </button>
                  ) : (
                    <Link
                      href={
                        isCorporate
                          ? subMenu?.pageUrl || ''
                          : mainMenuLandingPage?.pageUrl
                            ? `/${mainMenuLandingPage.pageUrl}/${subMenu?.pageUrl || ''}`
                            : `/${subMenu?.pageUrl || ''}`
                      }
                      className={classNames(
                        'block flex w-full cursor-pointer items-center gap-[10px] px-[10px] py-[14px] text-[17px] hover:bg-gray-200',
                        {
                          'bg-gray-200': lastSelectedMenu === subMenu.title,
                        },
                      )}
                      onClick={(e) => {
                        e.stopPropagation()
                        closeMenu()
                        setLastSelectedMenu(subMenu.title)
                      }}
                    >
                      <span className="truncate">{subMenu.title}</span>
                    </Link>
                  )}
                </li>
              </>
            ))}
        </ul>

        <div
          className={classNames(
            'flex min-h-[100%] w-[41%] flex-col gap-[28px] border-l-[1px] px-[80px] pb-[40px] pt-[143px]',
            {
              'border-[#18B2E8]': isCorporate,
              'border-[#EEA900]': isConsulting,
              'border-[#004F9E]': isManagedServices,
            },
          )}
        >
          <p className="text-left text-[26px]" style={{ lineHeight: '32px' }}>
            {message}
          </p>
          <ul className="flex flex-col gap-[1px]">
            {clickedSubMenu?.hasSubMenuLandingPage && clickedSubMenu.subMenuLandingPage && (
              <li>
                <Link
                  href={
                    isCorporate
                      ? clickedSubMenu?.subMenuLandingPage?.pageUrl || ''
                      : `/${mainMenuLandingPage?.pageUrl || ''}/${clickedSubMenu?.subMenuLandingPage?.pageUrl || ''}`
                  }
                  className={classNames(
                    'group mb-[28px] flex cursor-pointer items-center gap-[10px] text-[22px]',
                  )}
                  onClick={closeMenu}
                >
                  {clickedSubMenu.subMenuLandingPage.title}
                  <Image
                    src="/icons/long_right_arrow.svg"
                    width="20"
                    height="10"
                    alt="arrow"
                    className="ease inline-block transition-transform duration-300 group-hover:translate-x-2"
                  />
                </Link>
              </li>
            )}
            {clickedSubMenu &&
              clickedSubMenu.secondarySubMenus.map((secondarySubMenu) => (
                <li key={secondarySubMenu.title}>
                  <Link
                    href={
                      isCorporate
                        ? secondarySubMenu.pageUrl || ''
                        : `/${mainMenuLandingPage?.pageUrl}/${clickedSubMenu?.subMenuLandingPage?.pageUrl}/${secondarySubMenu.pageUrl}` ||
                          ''
                    }
                    {...(isExternalUrl(
                      isCorporate
                        ? secondarySubMenu.pageUrl
                        : `/${mainMenuLandingPage?.pageUrl}/${clickedSubMenu?.subMenuLandingPage?.pageUrl}/${secondarySubMenu.pageUrl}` ||
                            '',
                    )
                      ? {
                          target: '_blank',
                          rel: 'noopener noreferrer',
                        }
                      : {})}
                    className={classNames(
                      'block flex w-full cursor-pointer items-center gap-[10px] px-[10px] py-[14px] text-[17px] hover:bg-gray-200',
                    )}
                    style={{ fontWeight: '400' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      closeMenu()
                    }}
                  >
                    {secondarySubMenu.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div className="mt-[103px] flex w-[33%] flex-col p-[20px]">
          {featuredResources && (
            <div className="min-h-[581px] bg-background_light_blue p-[30px]">
              <div className="relative h-auto w-full">
                <Image
                  src={featuredResources?.image || featuredResources?.image1}
                  width={450}
                  height={222}
                  alt={featuredResources?.title}
                  className="object-cover"
                />
              </div>
              <div className="mt-[20px]">
                <h3 className="main_text_big_semibold mb-[12px]">{featuredResources?.title}</h3>
                <p className="mb-[32px]">{featuredResources?.description}</p>
                {featuredResources?.button?.text?.customText && featuredResources?.resourceSlug && (
                  <Button
                    link={
                      featuredResources?.resourceSlug
                        ? `/${basePath}/resources/${
                            featuredResources?.resourceType === 'webinar'
                              ? `events-webinars/${featuredResources.resourceSlug}`
                              : `blog/${featuredResources.resourceSlug}`
                          }`
                        : ''
                    }
                    text={featuredResources.button.text.customText}
                    variant="primary"
                  />
                )}
              </div>
            </div>
          )}

          {featuredWebcast && (
            <div className="min-h-[450px] bg-background_light_blue p-[30px]">
              <div className="relative h-auto w-full">
                <Image
                  src={featuredWebcast?.image}
                  width={450}
                  height={222}
                  alt={featuredWebcast?.title}
                  className="object-cover"
                />
              </div>
              <div className="mt-[20px]">
                <h3 className="main_text_big_semibold mb-[12px]">{featuredWebcast?.title}</h3>
                <p className="mb-[32px]">{featuredWebcast?.description}</p>
                {featuredWebcast?.button?.text?.customText && (
                  <Button
                    link={featuredWebcast?.button.link}
                    text={featuredWebcast.button.text.customText}
                    variant="primary"
                    isExternal={true}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const SecondaryMenusTitleContainer = ({
  navbar,
  isCorporateSecondaryMenuOpen,
  setIsCorporateSecondaryMenuOpen,
}: {
  navbar: Navigation_V2
  isCorporateSecondaryMenuOpen: boolean
  setIsCorporateSecondaryMenuOpen: (value: boolean) => void
}) => {
  const { corporate, consulting, outsourcing, whoWeServe } = navbar
  const { isCorporate, isManagedServices, isConsulting, isWhoWeServe } = usePageType()
  const styles = {
    container: 'flex justify-start items-end w-full gap-[22px] large:gap-[36px] h-full mb-[10px]',
    menu: 'text-[16px] large:text-[17px] w-fit h-full py-[12px] cursor-pointer capitalize flex items-center hover:font-bold',
  }
  return (
    <ul className={styles.container}>
      <li
        className={classNames({
          [styles.menu]: true,
          'font-semibold text-[#004F9E]': isManagedServices,
        })}
      >
        <Link href="/managed-services">{outsourcing?.title}</Link>
      </li>
      <li
        className={classNames({
          [styles.menu]: true,
          'font-semibold text-[#004F9E]': isConsulting,
        })}
      >
        <Link href="/consulting">{consulting?.title}</Link>
      </li>
      <li
        className={classNames({
          [styles.menu]: true,
          'font-semibold text-[#004F9E]': isWhoWeServe,
        })}
      >
        <Link href="/who-we-serve">{whoWeServe?.title}</Link>
      </li>
      <li
        className={classNames({
          [styles.menu]: true,
          'font-semibold text-[#004F9E]': isCorporate,
        })}
        onClick={
          isCorporate
            ? () => setIsCorporateSecondaryMenuOpen(!isCorporateSecondaryMenuOpen)
            : undefined
        }
      >
        <Link href="/">{corporate?.title}</Link>
        {isCorporateSecondaryMenuOpen ? (
          <ChevronUpIcon className="h-6 w-[40px]" />
        ) : (
          <ChevronDownIcon className="h-6 w-[40px]" />
        )}
      </li>
    </ul>
  )
}

const GlobalMenuContainer = (props: Navigation_V2) => {
  const { isConsulting, isCorporate, isManagedServices, isWhoWeServe } = usePageType()
  const { globalMenu } = props
  const { consultingGlobalMenus, corporateGlobalMenus, outsourcingGlobalMenus } = globalMenu

  const menus = isConsulting
    ? consultingGlobalMenus
    : isCorporate
      ? corporateGlobalMenus
      : isWhoWeServe || isManagedServices
        ? outsourcingGlobalMenus
        : null
  return (
    <div className="extra-large:gap-[28px] mt-[5px] flex w-full items-center justify-end gap-[16px] text-center large:gap-[17px]">
      {menus && menus.map((menu, _i) => <GlobalMenu key={_i} {...menu} />)}

      <LanguagesContainer {...props} />
    </div>
  )
}

const LOCALE_TO_LANGUAGE_MAP: Record<string, string> = {
  en: 'ENG',
  de: 'GER',
  pl: 'POL',
}

const LanguagesContainer = (props: Navigation_V2) => {
  const { locale } = useRouter()

  const { languages } = props

  const [isLanguageSubMenuOpen, setIsLanguageSubMenuOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    LOCALE_TO_LANGUAGE_MAP[locale || 'en'],
  )
  return (
    <div className="relative flex w-[77px] cursor-pointer items-center justify-center gap-[2px]">
      <Image src="/icons/globe.svg" width={14} height={14} alt="Language selector" />
      <div
        className={styles.languagesContainer}
        onClick={() => setIsLanguageSubMenuOpen((prev) => !prev)}
      >
        <div className="flex items-center gap-[5px]">
          <p className="text-[13px] text-main_text"> {selectedLanguage} </p>
          <ChevronDownIcon className="h-6 w-[20px]" />
        </div>
        {isLanguageSubMenuOpen && (
          <LanguageSubMenu languages={languages} setSelectedLanguage={setSelectedLanguage} />
        )}
      </div>
    </div>
  )
}

const LanguageSubMenu = ({
  languages,
  setSelectedLanguage,
}: {
  languages: string[]
  setSelectedLanguage: (value: string) => void
}) => {
  const countryRoutes = {
    ENG: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    POL: `${process.env.NEXT_PUBLIC_BASE_URL_PL}`,
    GER: `${process.env.NEXT_PUBLIC_BASE_URL_DE}`,
  }

  return (
    <ul className="absolute left-0 top-[30px] z-10 flex w-[77px] flex-col gap-[10px] bg-white py-[10px] pt-[10px] text-center shadow-sm">
      {languages.map((language) => {
        const route = countryRoutes[language as keyof typeof countryRoutes] || '/'

        return (
          <li key={language}>
            <a
              href={route}
              target="_blank"
              rel="noopener noreferrer"
              className="block flex w-full cursor-pointer items-center justify-center px-2 py-1 text-[13px] text-main_text hover:bg-gray-100"
              onClick={() => setSelectedLanguage(language)}
            >
              {language}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
