import type { CircularProgressBlockType, CircularProgressCard } from 'lib/types'
import { useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: CircularProgressBlockType
}

const SVG_SIZE = 220
const SVG_RADIUS = 108.5
const SVG_PATH_D =
    'M110 1.5C131.459 1.5 152.437 7.86342 170.279 19.7856C188.122 31.7077 202.029 48.6531 210.241 68.4789C218.453 88.3046 220.602 110.12 216.415 131.167C212.229 152.214 201.895 171.547 186.721 186.721C171.547 201.895 152.214 212.229 131.167 216.415C110.12 220.602 88.3046 218.453 68.4788 210.241C48.6531 202.029 31.7077 188.122 19.7855 170.279C7.86341 152.437 1.5 131.459 1.5 110'
const FALLBACK_PATH_LENGTH = Math.ceil(2 * Math.PI * SVG_RADIUS)

const clampProgress = (card?: CircularProgressCard) => {
    if (!card) return 100
    if (typeof card.progress === 'number') {
        return Math.min(Math.max(card.progress, 0), 100)
    }
    if (card.suffix === '%' && typeof card.value === 'number') {
        return Math.min(Math.max(card.value, 0), 100)
    }
    return 100
}

const CircularProgressBlock = ({ block }: Props) => {
    const safeBlock = block || ({} as CircularProgressBlockType)
    const {
        anchorId,
        heading,
        subheading,
        includeAnimation,
        cards,
        className,
    } = safeBlock

    const animate = includeAnimation ?? true
    const cardsSafe = useMemo(() => cards || [], [cards])
    const valueRefs = useRef<(HTMLSpanElement | null)[]>([])
    const pathRefs = useRef<(SVGPathElement | null)[]>([])
    const mpContainerRef = useRef<HTMLElement | null>(null)
    const [hasAnimated, setHasAnimated] = useState(false)

    useEffect(() => {
        if (!animate) {
            setHasAnimated(true)
            return
        }
        if (!cardsSafe.length || hasAnimated) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setHasAnimated(true)
                        observer.disconnect()
                    }
                })
            },
            { threshold: 0.35 },
        )

        const target =
            (anchorId && document.getElementById(anchorId)) ||
            mpContainerRef.current

        if (target) observer.observe(target)
        return () => observer.disconnect()
    }, [anchorId, animate, cardsSafe.length, hasAnimated])

    useEffect(() => {
        if (!hasAnimated) return

        valueRefs.current.forEach((el, idx) => {
            if (!el) return
            const target = cardsSafe[idx]?.value || 0

            if (!animate) {
                el.textContent = `${target}`
                return
            }

            const duration = 1200
            const start = performance.now()

            const step = (now: number) => {
                const progress = Math.min((now - start) / duration, 1)
                const eased = 1 - Math.pow(1 - progress, 3)
                const current = Math.round(target * eased)
                el.textContent = `${current}`
                if (progress < 1) requestAnimationFrame(step)
                else el.textContent = `${target}`
            }

            requestAnimationFrame(step)
        })
    }, [cardsSafe, hasAnimated, animate])

    useEffect(() => {
        const lengths = pathRefs.current.map((path) => {
            if (!path) return FALLBACK_PATH_LENGTH
            const length = path.getTotalLength()
            path.style.strokeDasharray = `${length}`
            return length
        })

        const setFinalStroke = (ratio: number) => {
            pathRefs.current.forEach((path, idx) => {
                if (!path) return
                const length = lengths[idx] || FALLBACK_PATH_LENGTH
                const targetOffset =
                    length * (1 - ratio * (clampProgress(cardsSafe[idx]) / 100))
                path.style.strokeDashoffset = `${targetOffset}`
            })
        }

        if (!animate) {
            setFinalStroke(1)
            return
        }

        if (!hasAnimated) {
            pathRefs.current.forEach((path, idx) => {
                if (!path) return
                const length = lengths[idx] || FALLBACK_PATH_LENGTH
                path.style.strokeDashoffset = `${length}`
            })
            return
        }

        const duration = 1200
        const start = performance.now()

        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setFinalStroke(eased)
            if (progress < 1) requestAnimationFrame(tick)
        }

        requestAnimationFrame(tick)
    }, [animate, cardsSafe, hasAnimated])

    if (!cardsSafe.length) return null

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            ref={mpContainerRef as any}
        >
            <div className="mp-container text-center">
                {heading && <h2 className="mp-h2 text-slate-900">{heading}</h2>}
                {subheading && (
                    <p className="mp-body mt-3 text-slate-600">{subheading}</p>
                )}
            </div>

            <div className="mp-container mt-10 grid gap-6 tab:mt-12 tab:grid-cols-3">
                {cardsSafe.map((card, idx) => (
                    <div
                        key={card._key || idx}
                        className="flex flex-col items-center bg-white p-6 text-center"
                    >
                        <div className="relative mb-4 flex items-center justify-center">
                            <svg
                                width={SVG_SIZE}
                                height={SVG_SIZE}
                                viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-[180px] w-[180px] tab:h-[190px] tab:w-[190px]"
                            >
                                <circle
                                    cx="110"
                                    cy="110"
                                    r={SVG_RADIUS}
                                    stroke="#DDF4FD"
                                    strokeWidth="3"
                                />
                                <path
                                    ref={(el) => {
                                        pathRefs.current[idx] = el
                                    }}
                                    d={SVG_PATH_D}
                                    stroke="#004F9E"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    style={{
                                        strokeDasharray: FALLBACK_PATH_LENGTH,
                                        strokeDashoffset: FALLBACK_PATH_LENGTH,
                                    }}
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                                <div className="flex items-baseline gap-1 text-slate-900">
                                    <span
                                        className="mp-h5 font-semibold"
                                        ref={(el) => {
                                            valueRefs.current[idx] = el
                                        }}
                                    >
                                        {animate ? '0' : card.value}
                                    </span>
                                    {card.suffix && (
                                        <span className="mp-h7 font-semibold text-slate-900">
                                            {card.suffix}
                                        </span>
                                    )}
                                </div>

                                {card.title && (
                                    <p className="mt-2 mp-p3 text-[#444444]">
                                        {card.title}
                                    </p>
                                )}

                                {card.description && (
                                    <p className="mt-1 mp-p3 text-[#444444]">
                                        {card.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default CircularProgressBlock
