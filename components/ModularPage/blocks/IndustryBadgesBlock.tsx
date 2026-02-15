import IndustryBadges from 'components/IndustryBadges'
import type { IndustryBadgesBlockType } from 'lib/types'

interface Props {
    block: IndustryBadgesBlockType
}

const IndustryBadgesBlock = ({ block }: Props) => {
    if (!block) return null

    const { anchorId, className, background, title, badges } = block
    const safeBadges =
        badges
            ?.filter((badge) => badge?.image)
            .map((badge) => ({
                src: badge.image || '',
                alt: badge.alt,
            })) || []

    if (!safeBadges.length) return null

    return (
        <IndustryBadges
            id={anchorId}
            sectionClassName={className}
            background={background}
            title={title}
            badges={safeBadges}
        />
    )
}

export default IndustryBadgesBlock
