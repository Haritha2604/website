import classNames from 'classnames'
import { MenuProps, Navigation, SubMenu } from 'lib/types'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import useCategoryType from '@/hooks/useCategoryType'
import usePageType from '@/hooks/usePageType'

function getSegmentCount(pathname: string | null) {
  if (!pathname) return 0
  const segments = pathname.split('/').filter((segment) => segment !== '')
  return segments.length
}

const matchesPathName = (pathname: string | null, paths: string[]) => {
  return paths.some((path) => pathname?.includes(path))
}

const styles = {
  outerContainer: 'w-full hidden large:block',
  container:
    'container hidden large:flex max-w-[1250px] mx-auto flex gap-[20px] justify-end items-center pt-[17px] pb-[15px]',
  link: ' link text-menuItemGroupBar capitalize',
  productGroupItem: 'productGroupItem flex items-center gap-2 text-[13px] text-white',
  item: 'item capitalize text-[13px] flex items-center gap-2',
  item_active: 'border-b-main_text border-b-[3px]',
  outerSubMenuContainer: 'absolute flex items-center gap-8 top-full left-[-300px] w-full bg-white',
  submenuContainer: 'mx-auto max-w-[1350px] flex justify-end',
  submenuContent:
    'flex flex-wrap gap-[32px] w-[1030px] border-[1px] px-[43px] py-[41px] shadow-sm z-10 bg-white',
  sap_item_active: 'border-b-sap_yellow border-b-[3px]',
  hr_payroll_services_solutions_active: 'border-b-[3px] border-white',
  dropdownTrigger: 'cursor-pointer relative',
}

const lightBlueColorPathNames = ['investors', 'sustainability']

const GroupBar = (props: Navigation) => {
  const { isSapProducts, isHrPayrollServices, isHrPayrollSolutions } = useCategoryType()
  const { isPeopleHub, isCorporate, isConsulting, isOutsourcing } = usePageType()
  const pathname = usePathname()

  if (isPeopleHub) return null
  const parentMenu = isConsulting
    ? props.consulting
    : isOutsourcing
      ? props.outsourcing
      : isCorporate
        ? props.corporate
        : null

  return (
    <div className="groupBar relative">
      <div
        className={classNames(styles.outerContainer, {
          'bg-background_light_blue': matchesPathName(pathname, lightBlueColorPathNames),
          'bg-[#004f9e]': isHrPayrollSolutions,
          'bg-[#e65a25]': isHrPayrollServices,
          'bg-[#58595b]': isSapProducts,
        })}
      >
        <div
          className={classNames({
            [styles.container]: true,
            ['pr-[65px]']: isCorporate,
            ['pr-[20px]']: !isCorporate,
          })}
        >
          {parentMenu && <Bar navigation={parentMenu} />}
        </div>
      </div>
    </div>
  )
}

const Bar = ({ navigation }: { navigation: MenuProps[] }) => {
  const pathname = usePathname()
  const { isSapProducts, isHrPayrollServices, isHrPayrollSolutions, isOther } = useCategoryType()
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      {navigation?.map((menu: MenuProps) => {
        return menu.page.subMenus?.map((subMenu, index) => {
          const dropdownId = `${menu.page.pageUrl}-${index}`
          const isDropdownOpen = activeDropdown === dropdownId

          // if (subMenu.secondarySubmenus) {
          //     return (
          //         <div
          //             key={index}
          //             ref={dropdownRef}
          //             className={classNames(styles.dropdownTrigger, {
          //                 hidden: !pathname?.includes(
          //                     menu.page.pageUrl,
          //                 ),
          //                 [styles.item_active]:
          //                     isOther &&
          //                     getSegmentCount(pathname) === 2 &&
          //                     matchesPathName(pathname, [
          //                         subMenu.pageUrl,
          //                     ]),
          //                 [styles.productGroupItem]:
          //                     (subMenu && isSapProducts) ||
          //                     isHrPayrollServices ||
          //                     isHrPayrollSolutions,
          //                 [styles.item]:
          //                     getSegmentCount(pathname) === 2,
          //                 [styles.hr_payroll_services_solutions_active]:
          //                     (isHrPayrollServices ||
          //                         isHrPayrollSolutions) &&
          //                     getSegmentCount(pathname) === 3 &&
          //                     matchesPathName(pathname, [
          //                         subMenu.pageUrl,
          //                     ]),
          //                 [styles.sap_item_active]:
          //                     isSapProducts &&
          //                     getSegmentCount(pathname) === 3 &&
          //                     matchesPathName(pathname, [
          //                         subMenu.pageUrl,
          //                     ]),
          //             })}
          //             onClick={() => {
          //                 setActiveDropdown(
          //                     isDropdownOpen ? null : dropdownId,
          //                 )
          //             }}
          //         >
          //             <div className="flex items-center gap-2">
          //                 {subMenu.title}
          //                 <ChevronDownIcon />
          //             </div>
          //             {isDropdownOpen && (
          //                 <DropDown
          //                     secondarySubmenus={
          //                         subMenu.secondarySubmenus
          //                     }
          //                     onClose={() => setActiveDropdown(null)}
          //                 />
          //             )}
          //         </div>
          //     )
          // }

          return (
            <Link
              key={index}
              className={classNames({
                hidden: !pathname?.includes(menu.page.pageUrl),
                [styles.item_active]:
                  isOther &&
                  getSegmentCount(pathname) === 2 &&
                  matchesPathName(pathname, [subMenu.pageUrl]),
                [styles.productGroupItem]:
                  (subMenu && isSapProducts) || isHrPayrollServices || isHrPayrollSolutions,
                [styles.item]: getSegmentCount(pathname) === 2,
                [styles.hr_payroll_services_solutions_active]:
                  (isHrPayrollServices || isHrPayrollSolutions) &&
                  getSegmentCount(pathname) === 3 &&
                  matchesPathName(pathname, [subMenu.pageUrl]),
                [styles.sap_item_active]:
                  isSapProducts &&
                  getSegmentCount(pathname) === 3 &&
                  matchesPathName(pathname, [subMenu.pageUrl]),
              })}
              href={subMenu.pageUrl}
            >
              {subMenu.title}
            </Link>
          )
        })
      })}
    </>
  )
}

interface DropDownProps {
  secondarySubmenus: SubMenu[]
  onClose: () => void
}

const DropDown = ({ secondarySubmenus, onClose }: DropDownProps) => {
  return (
    <div className={styles.outerSubMenuContainer}>
      <div className={styles.submenuContainer}>
        <div className={styles.submenuContent}>
          {secondarySubmenus.map((secondarySubMenu, index) => (
            <Link
              key={index}
              href={secondarySubMenu.pageUrl}
              onClick={(e) => {
                e.stopPropagation()
                onClose()
              }}
              className="cursor-pointer transition-colors hover:text-blue-600"
            >
              {secondarySubMenu.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default GroupBar
