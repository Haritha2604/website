// Using JS-driven marquee to avoid flex shrink/overlap issues
import SanityImage from 'components/SanityImage'
import type { LogoGridBlockType } from 'lib/types'
import { useEffect, useMemo, useRef } from 'react'

interface Props {
    block: LogoGridBlockType
}

const LogoGridBlock = ({ block }: Props) => {
    const {
        anchorId,
        heading,
        description,
        customerStoryLogos,
        outerBackground,
        innerBackground,
        sectionClassName,
        className,
    } = block

    const storyLogos = useMemo(
        () =>
            customerStoryLogos?.map((customer) => ({
                _key: customer._id,
                name: customer.name,
                image: customer.logo?.asset,
            })) || [],
        [customerStoryLogos],
    )

    const listRef = useRef<HTMLUListElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!storyLogos.length) return

        const track = trackRef.current
        const list = listRef.current
        if (!track || !list) return

        let offset = 0
        let raf: number
        const listWidth = list.getBoundingClientRect().width || 1
        const speed = 0.6 // px per frame

        const tick = () => {
            offset -= speed
            if (Math.abs(offset) >= listWidth) {
                offset = 0
            }
            track.style.transform = `translateX(${offset}px)`
            raf = requestAnimationFrame(tick)
        }

        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [storyLogos])

    const logoCardClass =
        'flex h-[110px] w-[220px] items-center justify-center rounded-lg border border-slate-100 px-4 transition'

    if (!storyLogos.length) return null

    return (
        <section
            id={anchorId || undefined}
            className={['px-4 py-16', sectionClassName || '', className]
                .filter(Boolean)
                .join(' ')}
            style={
                outerBackground ? { background: outerBackground } : undefined
            }
        >
            <div className="mp-container">
                {(heading || description) && (
                    <div className="mb-16 text-center">
                        {heading && (
                            <h2 className="mp-h7 font-semibold text-main_text">
                                {heading}
                            </h2>
                        )}
                        {description && (
                            <p className="mp-body mt-3 text-slate-600">
                                {description}
                            </p>
                        )}
                    </div>
                )}
                <div
                    className="rounded-3xl overflow-hidden"
                    style={
                        innerBackground
                            ? { background: innerBackground }
                            : undefined
                    }
                >
                    <div className="relative overflow-hidden px-6 laptop:px-12">
                        <div
                            ref={trackRef}
                            className="flex w-full flex-nowrap"
                            style={{ willChange: 'transform' }}
                        >
                            {[0, 1].map((cloneIndex) => (
                                <ul
                                    key={cloneIndex}
                                    ref={cloneIndex === 0 ? listRef : undefined}
                                    className="flex min-w-max flex-shrink-0 flex-nowrap items-center gap-8 pr-8"
                                    aria-hidden={cloneIndex === 1}
                                >
                                    {storyLogos.map((logo) => {
                                        const image = logo.image
                                        const content = image ? (
                                            <SanityImage
                                                asset={image}
                                                alt={logo.name || 'Logo'}
                                                width={220}
                                                height={110}
                                                loading="lazy"
                                                className="h-[110px] w-[220px] max-w-none object-contain"
                                            />
                                        ) : (
                                            <div className="mp-p2-semi text-center text-darkest_blue">
                                                {logo.name}
                                            </div>
                                        )

                                        return (
                                            <li
                                                key={`${logo._key || logo.name}-${cloneIndex}`}
                                                className="flex-shrink-0"
                                            >
                                                <div className={logoCardClass}>
                                                    {content}
                                                </div>
                                            </li>
                                        )
                                    })}
                                </ul>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LogoGridBlock
