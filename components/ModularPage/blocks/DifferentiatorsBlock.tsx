import type { DifferentiatorsBlockType } from 'lib/types'

import ModelCardsGrid from './shared/ModelCardsGrid'

interface Props {
    block: DifferentiatorsBlockType
}

const DifferentiatorsBlock = ({ block }: Props) => {
    if (!block) return null

    const {
        anchorId,
        theme = 'dark',
        background,
        heading,
        cards,
        includeAnimation,
        className,
    } = block

    const isLight = theme === 'light'

    const backgroundClass = background
        ? ''
        : isLight
          ? 'bg-background_light_blue'
          : 'bg-darkest_blue'

    const headingClass = isLight ? 'text-main_text' : 'text-white'

    const backgroundStyle = background ? { backgroundColor: background } : {}

    return (
        <section
            id={anchorId || undefined}
            className={[
                'px-4 py-[40px] desktop:py-[60px]',
                backgroundClass,
                className,
            ]
                .filter(Boolean)
                .join(' ')}
            style={backgroundStyle}
        >
            <div className="mp-container">
                {/* 12-column layout */}
                <div className="grid grid-cols-12 gap-y-10 desktop:py-[60px]">
                    {/* Centered title: 6 columns on desktop */}
                    {heading && (
                        <div className="col-span-12 desktop:col-start-2 desktop:col-span-10 wide:col-start-4 wide:col-span-6">
                            <h2
                                className={[
                                    'mp-h2 text-center font-semibold',
                                    headingClass,
                                ].join(' ')}
                            >
                                {heading}
                            </h2>
                        </div>
                    )}

                    {/* Cards: full width below heading */}
                    <div className="col-span-12">
                        <ModelCardsGrid
                            cards={cards}
                            includeAnimation={includeAnimation}
                            cardClassName=""
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default DifferentiatorsBlock
