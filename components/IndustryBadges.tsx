import Image from 'next/image'

type IndustryBadgeItem = {
    src: string
    alt?: string
}

type IndustryBadgesProps = {
    title?: string
    badges?: IndustryBadgeItem[]
    className?: string
    sectionClassName?: string
    id?: string
    background?: string
}

const styles = {
    container: 'w-full',
    wrapper:
        'max-w-[1511px] mx-auto px-[20px] tab:px-[50px] desktop:px-[100px] py-[60px] desktop:py-[80px]',
    title: 'text-center title_small_bold text-main_text',
    badgesRow: 'mt-[32px] flex flex-wrap justify-center gap-[24px]',
    badgeCard:
        'box-border w-[196px] h-[200px] rounded-[20px] border border-[#EAEAEA] bg-white flex items-center justify-center py-[48px] px-[56px]',
    badgeInner: 'w-full h-full flex items-center justify-center',
    badgeImage: 'w-full h-full object-contain',
}

export default function IndustryBadges({
    title = 'Recognized by industry experts',
    badges = [],
    className = '',
    sectionClassName = '',
    id,
    background,
}: IndustryBadgesProps) {
    if (!badges || badges.length === 0) return null

    return (
        <section
            id={id}
            className={`${styles.container} ${sectionClassName}`.trim()}
            style={background ? { background } : undefined}
        >
            <div className={`${styles.wrapper} ${className}`.trim()}>
                <h2 className={styles.title}>{title}</h2>
                <div className={styles.badgesRow}>
                    {badges.map((badge, index) => (
                        <div
                            key={`${badge.src}-${index}`}
                            className={styles.badgeCard}
                        >
                            <div className={styles.badgeInner}>
                                <Image
                                    src={badge.src}
                                    alt={badge.alt || 'Industry badge'}
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    className={styles.badgeImage}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
