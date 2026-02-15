import type { ZalarisModelBlockType } from 'lib/types'
import { useEffect, useRef, useState } from 'react'
import SanityImage from '@/components/SanityImage'
import useInViewport from '@/hooks/useInViewport'

interface Props {
    block: ZalarisModelBlockType
}

const desktopPositions = [
    'desktop:left-0 desktop:top-[48%] wide2k:top-[38%]',
    'desktop:right-[10%] desktop:top-[13%] wide2k:right-[20%] desktop:top-[8%]',
    'desktop:right-0 desktop:bottom-[8%] wide2k:right-[6%] desktop:bottom-[10%]',
]

// rough touch points for when the stroke reaches each card (ordered by animation sequence)
const baseProgressThresholds = [0.22, 0.55, 0.82]
const animationOrder = [1, 2, 0] // cards animate/darken in the order 2, 3, 1
const progressRadius = 350
const progressCircumference = 2 * Math.PI * progressRadius

const getThemeClasses = (theme?: string) => {
    const isDark = theme === 'dark'
    return {
        wrapper: isDark ? 'bg-dark_blue text-white' : 'bg-white text-main_text',
        title: isDark ? 'text-white' : 'text-light_blue',
        body: isDark ? 'text-white' : 'text-sap_grey',
    }
}

const ZalarisModelBlock = ({ block }: Props) => {
    const safeBlock = block || ({} as ZalarisModelBlockType)
    const {
        anchorId,
        background,
        className,
        includeAnimation,
        title,
        mainDescription,
        personImage,
        cards,
    } = safeBlock
    const cardsToRender = cards || []
    const { ref, inView } = useInViewport<HTMLDivElement>({
        threshold: 0.35,
        rootMargin: '0px 0px -10% 0px',
    })

    const pathRef = useRef<SVGCircleElement | null>(null)
    const [progress, setProgress] = useState(0) // 0 to 1

    useEffect(() => {
        if (!includeAnimation) {
            setProgress(1)
            return
        }

        let frame: number

        if (inView) {
            const duration = 1000
            const start = performance.now()
            setProgress(0)

            const animate = (ts: number) => {
                const elapsed = ts - start
                const nextProgress = Math.min(elapsed / duration, 1)
                setProgress(nextProgress)
                if (nextProgress < 1) {
                    frame = requestAnimationFrame(animate)
                }
            }

            frame = requestAnimationFrame(animate)
        } else {
            setProgress(0)
        }

        return () => cancelAnimationFrame(frame)
    }, [includeAnimation, inView])

    useEffect(() => {
        const path = pathRef.current
        if (!path) return

        const length = path.getTotalLength()
        path.style.strokeDasharray = `${length} ${length}`
        path.style.strokeDashoffset = `${length * (1 - progress)}`
    }, [progress])

    if (!block) return null

    const sectionClasses = ['py-[60px]', 'desktop:py-[64px]', className]
        .filter(Boolean)
        .join(' ')

    const containerBackground =
        background ||
        'linear-gradient(135deg, #f3fbff 0%, #f7f8ff 55%, #fef7f4 100%)'

    return (
        <section id={anchorId || undefined} className={sectionClasses}>
            <div className="mp-container">
                <div
                    className="relative overflow-hidden rounded-[32px] border border-slate-100"
                    style={{ background: containerBackground }}
                >
                    <div className="relative px-5 py-[40px] desktop:pt-[100px] desktop:pb-0 tab:px-8 desktop:px-16 desktop:py-16">
                        {title && (
                            <h2 className="mp-h1-semi text-center font-semibold text-main_text">
                                {title}
                            </h2>
                        )}
                        {mainDescription && (
                            <p className="mp-body mx-auto mt-4 max-w-3xl text-center text-sap_grey">
                                {mainDescription}
                            </p>
                        )}

                        <div
                            ref={ref}
                            className="relative mt-10 flex w-full justify-center"
                        >
                            <div className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center gap-6 desktop:h-[660px]">
                                <div className="hidden desktop:flex w-full justify-center desktop:absolute desktop:inset-0 desktop:z-[5] desktop:items-center">
                                    <div className="relative w-full max-w-[540px] h-[660px]">
                                        <div
                                            className="ripple-layer absolute h-[660px] w-[650px]"
                                            aria-hidden
                                        >
                                            <svg
                                                viewBox="0 0 702 702"
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-full w-full"
                                            >
                                                <circle
                                                    opacity="0.1"
                                                    cx="351"
                                                    cy="351"
                                                    r="289.586"
                                                    className="fill-light_blue stroke-light_blue"
                                                    strokeWidth="0.828571"
                                                />
                                                <circle
                                                    opacity="0.1"
                                                    cx="351"
                                                    cy="351"
                                                    r="219.686"
                                                    className="fill-light_blue stroke-light_blue"
                                                    strokeWidth="0.628571"
                                                />
                                                <circle
                                                    opacity="0.1"
                                                    cx="351"
                                                    cy="351"
                                                    r="149.786"
                                                    className="fill-light_blue stroke-light_blue"
                                                    strokeWidth="0.428571"
                                                />
                                                <circle
                                                    ref={pathRef}
                                                    className="outer-circle stroke-dark_blue fill-transparent"
                                                    cx="351"
                                                    cy="351"
                                                    r={progressRadius}
                                                    strokeWidth="1"
                                                    style={{
                                                        strokeDasharray:
                                                            progressCircumference,
                                                        strokeDashoffset:
                                                            progressCircumference *
                                                            (1 - progress),
                                                        transform:
                                                            'rotate(290deg)',
                                                        transformOrigin:
                                                            '50% 50%',
                                                        transition:
                                                            'stroke-dashoffset .5s linear',
                                                    }}
                                                />
                                            </svg>
                                        </div>

                                        <div className="desktop:absolute desktop:bottom-0 z-10 overflow-hidden desktop:max-w-[520px] wide2k:max-w-[460px]">
                                            {personImage && (
                                                <SanityImage
                                                    asset={personImage}
                                                    alt={personImage?.alt || ''}
                                                    className="h-full w-full object-cover"
                                                    loading="lazy"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="relative grid w-full gap-6 desktop:h-[660px]">
                                    {cardsToRender.map((card, idx) => {
                                        const orderPosition =
                                            animationOrder.indexOf(idx)
                                        const threshold =
                                            baseProgressThresholds[
                                                orderPosition >= 0
                                                    ? orderPosition
                                                    : 0
                                            ] ?? 1
                                        const isDarkNow = progress >= threshold
                                        const {
                                            wrapper,
                                            title: titleClass,
                                            body,
                                        } = getThemeClasses(
                                            isDarkNow ? 'dark' : card.theme,
                                        )
                                        const animationClass = includeAnimation
                                            ? inView
                                                ? 'card-visible'
                                                : 'card-hidden'
                                            : ''

                                        const desktopPosition =
                                            desktopPositions[idx] ||
                                            desktopPositions[
                                                desktopPositions.length - 1
                                            ]
                                        const cornerClass =
                                            idx === 0
                                                ? 'rounded-[20px] desktop:rounded-br-none'
                                                : 'rounded-[20px] desktop:rounded-bl-none'

                                        return (
                                            <div
                                                key={card._key || idx}
                                                className={[
                                                    'chat-card',
                                                    wrapper,
                                                    animationClass,
                                                    desktopPosition,
                                                    cornerClass,
                                                ]
                                                    .filter(Boolean)
                                                    .join(' ')}
                                                style={
                                                    includeAnimation && inView
                                                        ? {
                                                              transitionDelay: `${
                                                                  Math.max(
                                                                      orderPosition,
                                                                      0,
                                                                  ) * 0.08
                                                              }s`,
                                                          }
                                                        : undefined
                                                }
                                            >
                                                {card.title && (
                                                    <p
                                                        className={`mp-h7 font-bold ${titleClass}`}
                                                    >
                                                        {card.title}
                                                    </p>
                                                )}
                                                {card.description && (
                                                    <p
                                                        className={`mp-p2 mt-[10px] ${body}`}
                                                    >
                                                        {card.description}
                                                    </p>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .ripple-layer {
                    position: absolute;
                    bottom: -160px;
                    overflow: hidden;
                    left: calc(50% - 350px);
                    right: 0;
                    display: table;
                    margin: auto;
                }

                .chat-card {
                    position: relative;
                    width: 100%;
                    max-width: 360px;
                    padding: 30px;
                    transition:
                        transform 250ms cubic-bezier(0.2, 0.8, 0.2, 1),
                        opacity 250ms ease,
                        box-shadow 250ms ease;
                    z-index: 10;
                }

                .chat-card::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background: linear-gradient(
                        145deg,
                        rgba(255, 255, 255, 0.08),
                        rgba(255, 255, 255, 0.18)
                    );
                    opacity: 0;
                    transition: opacity 400ms ease;
                    pointer-events: none;
                }

                .chat-card:hover::after {
                    opacity: 1;
                }

                .card-hidden {
                    opacity: 0;
                    transform: translateY(22px) scale(0.96);
                }

                .card-visible {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }

                @media (min-width: 1025px) {
                    .chat-card {
                        position: absolute;
                        width: 350px;
                    }
                }
            `}</style>
        </section>
    )
}

export default ZalarisModelBlock
