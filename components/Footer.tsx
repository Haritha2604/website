import type { Navigation_V2 } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import usePageType from '@/hooks/usePageType'

const styles = {
    footer: 'bg-darkest_blue z-20 relative rounded-t-[60px] overflow-hidden pt-[80px]',
    colorTopBar: 'h-[10px] flex w-full',
    orangeBar: 'bg-orange h-full rounded-r-2xl z-20 mr-[-5px] w-[calc(25%+5px)]',
    lightBlueBar: 'bg-light_blue h-full w-[calc(25%+5px)] rounded-r-2xl z-10',
    additionalBlueBar: 'bg-additional_blue h-full w-[calc(50%+5px)] ml-[-5px]',

    //Calc are used for the colorbar on the top of the footer, whereas the orangebar and lightblue bar are 25% + 5px and aadditional bluebar is 50% and with 5px it works
    container:
        'max-w-[1511px] m-auto px-[16px] tab:px-[52px] mt-[40px] mb-[45px] text-white relative  ',
    menuContainer:
        'w-full grid tab:grid-cols-2 laptop:grid-cols-3 midLarge:grid-cols-5 gap-[47px] ',
    logoRow: 'flex justify-center mt-[40px]',
    inlineMenuContainer:
        'flex flex-wrap justify-center items-center mt-[14px] gap-y-[6px] title_smallest_regular text-white',
    inlineMenuItem: 'flex items-center',
    inlineMenuSeparator: 'mx-[10px] text-white/60',
    buttonMargin: 'mb-[15px] w-[224px]',
    sectionTitle: 'footer_title_big text-[#18B2E8] font-bold mb-[22px]',
    columGap: 'flex gap-[20px] laptop:flex-row  flex-col',
    columWidth: 'large:w-[195px]',
    menuSectionTitle: 'button_semibold text-[white]  mb-[15px] ',
    pageLink: 'mb-[14px] text-[white] title_smallest_regular ',
    footerContainer: 'bg-[white]',
    footerBottom:
        'z-10 bg-white h-auto flex flex-col laptop:flex-row p-[16px] tab:px-[32px] max-w-[1511px] m-auto gap-y-[16px] gap-x-[32px] w-full laptop:w-full',
    leftFooterContent:
        'flex laptop:flex-row justify-center laptop:items-center gap-[8px] laptop:gap-[25px] w-full laptop:w-2/3',
    rightFooterContent:
        'flex laptop:flex-row items-center gap-[36px] laptop:gap-[48px] w-full laptop:w-1/3 justify-center laptop:justify-end flex-1 min-w-0',
    socialMediaIcon: 'flex items-center gap-[16px] desktop:gap-[28px]',
    copyrightText:
        'title_smallest_regular flex flex-wrap gap-x-[10px] gap-y-[4px] laptop:w-full break-words',
    languagesContainer:
        'flex gap-[10px] absolute desktop:bottom-[-65px] left-[50px] pb-[40px] ',
    languageLink: 'flex gap-[30px] text-white',
    switchWebsiteButton: {
        corporate:
            'flex justify-center items-center text-[13px] bg-[#22B1E6] text-white hover:bg-[#006489] rounded-[8px] py-[16px] w-[112px] h-[38px]',
        outsourcing:
            'flex justify-center items-center text-[13px] bg-[#004F9E] text-white hover:bg-[#17245F] rounded-[8px] py-[16px] w-[112px] h-[38px]',
        consulting:
            'flex justify-center items-center text-[13px] bg-sap_yellow text-black hover:bg-[#AA7900] rounded-[8px] py-[16px] w-[112px] h-[38px]',
    },
}

const Footer: React.FC<Navigation_V2> = (props) => {
    const { footer, languages, bottomPanel } = props

    const renderMenuItem = (menuItem: any, className?: string) => {
        const isExternalUrl = menuItem?.pageUrl?.includes('https')
        return (
            <Link
                href={menuItem.pageUrl || '/'}
                target={isExternalUrl ? '_blank' : '_self'}
                rel={isExternalUrl ? 'noopener noreferrer' : undefined}
                className={className}
            >
                {menuItem.title}
            </Link>
        )
    }

    const mobileMenu = footer?.find((section) => section.title === 'mobile')
    const desktopMenus = footer?.filter((section) => section.title !== 'mobile')
    const primaryMenus = desktopMenus?.slice(0, 5) ?? []
    const secondaryMenu = desktopMenus?.[5]
    const inlineItems =
        secondaryMenu?.subColumns
            ?.flatMap((column) => column?.rows ?? [])
            ?.flatMap((row) => row?.menusItem ?? []) ?? []

    const renderSection = (section: any, className?: string) => (
        <div key={section._key} className={className || ''}>
            <h5 className={styles.sectionTitle}>{section.title}</h5>

            <div className={styles.columGap}>
                {section?.subColumns?.map((column: any) => (
                    <div key={column._key} className={styles.columWidth}>
                        {column?.rows?.map((row: any) => (
                            <div key={row._key}>
                                {row.menuSectionTitle && (
                                    <h5 className={styles.menuSectionTitle}>
                                        {row.menuSectionTitle.toLocaleUpperCase()}
                                    </h5>
                                )}
                                {row?.menusItem?.map((menuItem: any) => (
                                    <div
                                        key={menuItem._key}
                                        className={styles.pageLink}
                                        style={
                                            menuItem.marginTop
                                                ? {
                                                      marginTop: `${menuItem.marginTop}px`,
                                                  }
                                                : {}
                                        }
                                    >
                                        {renderMenuItem(menuItem)}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )

    return (
        <footer className={styles.footer}>
            <div className={styles.colorTopBar}>
                <div className={styles.orangeBar}></div>
                <div className={styles.lightBlueBar}></div>
                <div className={styles.additionalBlueBar}></div>
            </div>
            <div className={styles.container}>
                <div className="hidden tab:block">
                    <div className={styles.menuContainer}>
                        {primaryMenus?.map((section) => renderSection(section))}
                    </div>

                    <div className={styles.logoRow}>
                        <Image
                            src="/logo/logo_white.svg"
                            width={120}
                            height={40}
                            alt="Zalaris"
                        />
                    </div>
                    {inlineItems.length > 0 && (
                        <div className={styles.inlineMenuContainer}>
                            {inlineItems.map((menuItem, index) => (
                                <div
                                    key={menuItem._key}
                                    className={styles.inlineMenuItem}
                                >
                                    {index > 0 && (
                                        <span
                                            className={
                                                styles.inlineMenuSeparator
                                            }
                                        >
                                            |
                                        </span>
                                    )}
                                    {renderMenuItem(menuItem, 'text-white')}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                {mobileMenu && (
                    <MobileFooter
                        menu={mobileMenu}
                        renderMenuItem={renderMenuItem}
                    />
                )}
                {languages?.length ? (
                    <div className="hidden tab:block">
                        <div className={styles.languagesContainer}>
                            <Image
                                src="/icons/globe_footer.svg"
                                width={20}
                                height={15}
                                alt="English"
                            />
                            <div className={styles.languageLink}>
                                {languages?.map((language, index) => {
                                    const countryRoutes = {
                                        ENG: `${process.env.NEXT_PUBLIC_BASE_URL}`,
                                        POL: `${process.env.NEXT_PUBLIC_BASE_URL_PL}`,
                                        GER: `${process.env.NEXT_PUBLIC_BASE_URL_DE}`,
                                    }

                                    const languageCode = language
                                        .slice(0, 3)
                                        .toUpperCase()
                                    const route =
                                        countryRoutes[
                                            languageCode as keyof typeof countryRoutes
                                        ] || '/'

                                    return (
                                        <a
                                            key={index}
                                            href={route}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {languageCode}
                                        </a>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                ) : null}
            </div>

            <div className={styles.footerContainer}>
                <div className={styles.footerBottom}>
                    <div className={styles.leftFooterContent}>
                        <p className={styles.copyrightText}>
                            &copy; {new Date().getFullYear()} Zalaris. All
                            Rights Reserved.
                        </p>
                    </div>
                    <div className={styles.rightFooterContent}>
                        <Image
                            src="/logo/logo_SAP_gold.svg"
                            width={47}
                            height={28}
                            alt="SAP"
                        ></Image>

                        <div className={styles.socialMediaIcon}>
                            <Link
                                href={bottomPanel?.socialMedia?.linkedinLink}
                                target="_blank"
                            >
                                <Image
                                    src="/logo/socialmedia_linkedIn.svg"
                                    width={18}
                                    height={18}
                                    alt="Linkedin"
                                ></Image>
                            </Link>
                            <Link
                                href={bottomPanel?.socialMedia?.facebookLink}
                                target="_blank"
                            >
                                <Image
                                    src="/logo/socialmedia_fb.svg"
                                    width={18}
                                    height={18}
                                    alt="Facebook"
                                ></Image>
                            </Link>
                            <Link
                                href={bottomPanel?.socialMedia?.youtubeLink}
                                target="_blank"
                            >
                                <Image
                                    src="/logo/socialmedia_youtube.svg"
                                    width={18}
                                    height={18}
                                    alt="Youtube"
                                ></Image>
                            </Link>
                            <Link
                                href={bottomPanel?.socialMedia?.instagramLink}
                                target="_blank"
                            >
                                <Image
                                    src="/logo/socialmedia_instagram.svg"
                                    width={18}
                                    height={18}
                                    alt="InstaGram"
                                ></Image>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

const MobileFooter = ({
    menu,
    renderMenuItem,
}: {
    menu: any
    renderMenuItem: (menuItem: any) => React.JSX.Element
}) => {
    return (
        <div className="block tab:hidden relative">
            {menu?.subColumns?.map((column: any) =>
                column?.rows?.map((row: any) =>
                    row?.menusItem?.map((menuItem: any) => (
                        <div
                            key={menuItem._key}
                            className="text-white mb-[26px] title_smallest_regular"
                        >
                            {renderMenuItem(menuItem)}
                        </div>
                    )),
                ),
            )}
        </div>
    )
}

const FooterButtons = () => {
    const {
        isCorporate,
        isConsulting = false,
        isOutsourcing = false,
    } = usePageType()

    const styles = {
        container: 'flex flex-col gap-[20px] justify-between',
    }
    return (
        <div className={styles.container}>
            <CorporateButton isMain={isCorporate} />
            <ConsultingButton isConsulting={isConsulting} />
            <OutsourcingButton isOutsourcing={isOutsourcing} />
        </div>
    )
}

const ConsultingButton = ({ isConsulting }: { isConsulting: boolean }) => {
    if (isConsulting) return null
    return (
        <Link
            className={styles.switchWebsiteButton.consulting}
            href="/consulting"
        >
            Consulting
        </Link>
    )
}
const OutsourcingButton = ({ isOutsourcing }: { isOutsourcing: boolean }) => {
    if (isOutsourcing) return null
    return (
        <Link
            className={styles.switchWebsiteButton.outsourcing}
            href="/outsourcing"
        >
            Outsourcing
        </Link>
    )
}

const CorporateButton = ({ isMain }: { isMain: boolean }) => {
    if (isMain) return null
    return (
        <Link className={styles.switchWebsiteButton.corporate} href="/">
            Corporate
        </Link>
    )
}
