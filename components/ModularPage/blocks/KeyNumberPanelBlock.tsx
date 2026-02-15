import type { KeyNumberPanelBlockType } from 'lib/types'
import { useEffect, useMemo, useRef, useState } from 'react'

const numberFormatter = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
})

const formatNumber = (value: number) => numberFormatter.format(value)

interface Props {
    block: KeyNumberPanelBlockType
}

const KeyNumberPanelBlock = ({ block }: Props) => {
    const {
        anchorId,
        className,
        heading,
        subheading,
        cards,
        includeAnimation,
    } = block || ({} as KeyNumberPanelBlockType)

    const animate = includeAnimation ?? true
    const cardsSafe = useMemo(() => cards || [], [cards])
    const containerRef = useRef<HTMLElement | null>(null)
    const valueRefs = useRef<(HTMLSpanElement | null)[]>([])
    const [shouldAnimate, setShouldAnimate] = useState(false)
    const [animationComplete, setAnimationComplete] = useState(!animate)
    const observerTriggeredRef = useRef(false)

    useEffect(() => {
        valueRefs.current = valueRefs.current.slice(0, cardsSafe.length)
    }, [cardsSafe.length])

    useEffect(() => {
        if (!animate) {
            setAnimationComplete(true)
            return
        }

        if (shouldAnimate || !cardsSafe.length) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !observerTriggeredRef.current) {
                        observerTriggeredRef.current = true
                        setShouldAnimate(true)
                        observer.disconnect()
                    }
                })
            },
            { threshold: 0.4 },
        )

        const target =
            (anchorId && document.getElementById(anchorId)) ||
            containerRef.current

        if (target) {
            observer.observe(target)
        }

        return () => observer.disconnect()
    }, [animate, anchorId, cardsSafe.length, shouldAnimate])

    useEffect(() => {
        if (!animate || !shouldAnimate || animationComplete) return
        if (!cardsSafe.length) {
            setAnimationComplete(true)
            return
        }

        let isMounted = true
        let pending = cardsSafe.length

        const handleAnimationEnd = () => {
            if (!isMounted) return
            pending -= 1
            if (pending <= 0) {
                setAnimationComplete(true)
            }
        }

        valueRefs.current.forEach((el, idx) => {
            if (!el) {
                handleAnimationEnd()
                return
            }

            const targetValue = cardsSafe[idx]?.value ?? 0
            const duration = 1400
            const start = performance.now()

            const step = (now: number) => {
                if (!isMounted) return
                const progress = Math.min((now - start) / duration, 1)
                const eased = 1 - Math.pow(1 - progress, 3)
                const current = Math.round(targetValue * eased)
                el.textContent = formatNumber(current)
                if (progress < 1) {
                    requestAnimationFrame(step)
                } else {
                    el.textContent = formatNumber(targetValue)
                    handleAnimationEnd()
                }
            }

            requestAnimationFrame(step)
        })

        return () => {
            isMounted = false
        }
    }, [animate, animationComplete, shouldAnimate, cardsSafe])

    const isCounting = animate && !animationComplete

    const sectionClasses = [
        'px-4 py-[40px] tab:py-[60px] wide:py-[80px]',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <section
            id={anchorId || undefined}
            className={sectionClasses}
            ref={containerRef}
        >
            <div className="mp-container">
                <div className="text-center">
                    {heading && (
                        <h2 className="mp-h2 font-semibold text-main_text">
                            {heading}
                        </h2>
                    )}
                    {subheading && (
                        <p className="mt-3 mp-p3 text-sap_grey">{subheading}</p>
                    )}
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 desktop:grid-cols-4">
                    {cardsSafe.map((card, idx) => (
                        <div
                            key={card._key || idx}
                            className="flex flex-col items-center justify-center rounded-[22px] border border-[#e5e8f6] bg-white px-5 py-7 text-center shadow-[0_20px_40px_rgba(15,32,94,0.1)]"
                        >
                            <div className="flex items-baseline gap-2 text-main_text">
                                <span
                                    className="mp-h1-semi"
                                    ref={(el) => {
                                        valueRefs.current[idx] = el
                                    }}
                                >
                                    {isCounting
                                        ? '0'
                                        : formatNumber(card.value ?? 0)}
                                </span>
                                {card.suffix && (
                                    <span className="mp-h5 text-sap_blue">
                                        {card.suffix}
                                    </span>
                                )}
                            </div>

                            {card.description && (
                                <p className="mt-1 mp-p3 text-sap_grey">
                                    {card.description}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default KeyNumberPanelBlock
