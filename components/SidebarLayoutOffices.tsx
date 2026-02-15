import classNames from 'classnames'
import Chevron from 'components/Chevron'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import snakeCaseToNormal from 'utils/snakeCaseToNormal'

const styles = {
  container: 'grid grid-cols-5 gap-10',
  menuContainer: 'border-l-2 pl-[17px] w-fit sticky top-[130px] ',
  leftContainer: (hasSidebar?: boolean) =>
    classNames('col-span-5', {
      'desktop:col-span-4': hasSidebar,
      'desktop:col-span-5': !hasSidebar,
    }),

  rightContainer: 'col-span-1 relative hidden  desktop:block',
  titleContainer: 'mb-[22px] flex items-start mt-[5px] gap-2',
  menuText: ' flex items-center gap-2 my-[22px] text-[14px]',
  selectedMenuText: 'main_text_small_semibold text-dark_blue',
  unselectedMenuText: 'text-main_text',
  defaultColor: 'text-dark_blue',
  solutionColor: 'text-dark_blue',
  sapColor: 'text-main_text',
}

export type SidebarMenu = {
  text: string
  slug: string
  navigationType: 'internal' | 'external'
}

type variation = 'managed-services' | 'consulting' | undefined | null
export interface SidebarLayoutProps {
  children: React.ReactNode
  menu: SidebarMenu[]
  title: string
  variation?: variation
  disableHighlightTitle?: boolean
  hasSidebar?: boolean
}

const menuTextClass = (variation: variation | undefined): string => {
  return classNames({
    ['text-[20px] text-dark_blue']: true,
    ['text-orange']: variation === 'consulting',
    ['text-dark_blue']: variation === 'managed-services',
  })
}

const linkTextClass = (variation: variation | undefined): string => {
  return classNames({
    ['text-[14px] font-semibold  text-dark_blue']: true,
    ['text-orange font-semibold  ']: variation === 'consulting',
    ['text-dark_blue font-semibold  ']: variation === 'managed-services' || variation === undefined,
  })
}

const borderColor = (variation: variation): string => {
  return classNames({
    [' border-orange']: variation === 'consulting',
    [' border-dark_blue']: variation === 'managed-services' || variation === undefined,
  })
}

const variationColor = (variation: variation): string => {
  return classNames({
    ['#E9580C']: variation === 'consulting',
    ['#004F9E']: variation === 'managed-services' || variation === undefined || variation === null,
  })
}

const arrowClass = (
  variation: variation,
  activeMenuIndex: number | null,
  menuItem?: boolean,
): string => {
  return classNames({
    ['transparent']: !menuItem && activeMenuIndex !== null,
    [variationColor(variation)]: menuItem,
    [variationColor(variation)]: activeMenuIndex === activeMenuIndex,
  })
}

export default function SidebarLayoutOffices({
  children,
  menu,
  title,
  variation,
  disableHighlightTitle,
  hasSidebar = true,
}: SidebarLayoutProps) {
  const path = usePathname()
  const [activeMenuIndex, setActiveMenuIndex] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return

      const sections = menu?.filter((item) => item.navigationType === 'internal') || []
      const scrollPosition = window.scrollY + 100

      for (let i = 0; i < sections.length; i++) {
        const item = sections[i]
        const targetId = item.slug.replace('#', '')
        const element = document.getElementById(targetId)

        if (element) {
          const elementTop = element.offsetTop
          const elementBottom = elementTop + element.offsetHeight

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveMenuIndex(i)
            return
          }
        }
      }

      setActiveMenuIndex(null)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [menu])

  return (
    <div className={styles.container} id="sidebar-layout">
      <div className={styles.leftContainer(hasSidebar)}>{children}</div>
      {hasSidebar && (
        <div className={styles.rightContainer}>
          <div className={styles.menuContainer + borderColor(variation)}>
            <div className={styles.titleContainer}>
              <span className="mt-[8px]">
                <Chevron
                  color={
                    disableHighlightTitle ? 'transparent' : arrowClass(variation, activeMenuIndex)
                  }
                />
              </span>
              <h2 className={menuTextClass(variation)}>{snakeCaseToNormal(title)}</h2>
            </div>
            {menu?.map((item, _i) => (
              <Link
                key={_i}
                href={item.slug}
                {...((item.slug.startsWith('http://') || item.slug.startsWith('https://')) && {
                  target: '_blank',
                  rel: 'noopener noreferrer',
                })}
              >
                <div
                  className={classNames({
                    [styles.menuText]: true,
                  })}
                >
                  <Chevron
                    color={
                      (item.navigationType === 'internal' && _i === activeMenuIndex) ||
                      (item.navigationType === 'external' && path?.includes(item.slug))
                        ? arrowClass(variation, activeMenuIndex, true)
                        : 'transparent'
                    }
                    className="h-4 w-4 flex-shrink-0"
                  />
                  <span
                    className={
                      (item.navigationType === 'internal' && _i === activeMenuIndex) ||
                      (item.navigationType === 'external' && path?.includes(item.slug))
                        ? linkTextClass(variation)
                        : ''
                    }
                  >
                    {snakeCaseToNormal(item.text)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
