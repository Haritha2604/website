import SanityImage from 'components/SanityImage'
import Wysiwyg from 'components/Wysiwyg'
import type { CircularTabsBlockType } from 'lib/types'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: CircularTabsBlockType
}

const ROTATION_MS = 6000
const ANIMATION_KICK_MS = 30

// Desktop orbit sizing (tuned to match the “left arc + center phone” layout)
const ORBIT_W = 360
const ORBIT_H = 360
const ARC_RADIUS = 150
const ARC_CENTER_X = 260
const ARC_CENTER_Y = 180
const ANGLE_START = 205 // degrees
const ANGLE_END = 335 // degrees

const clampIndex = (value: number, max: number) => ((value % max) + max) % max

const CircularTabsBlock = ({ block }: Props) => {
    const {
        anchorId,
        className,
        heading,
        subheading,
        tabs = [],
        background,
        includeAnimation,
    } = block || {}

    const totalTabs = tabs.length
    const [activeIndex, setActiveIndex] = useState(0)
    const [displayIndex, setDisplayIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)
    const animationTimeoutRef = useRef<number | null>(null)

    const animationEnabled = includeAnimation ?? true

    // Button refs for keyboard focus
    const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([])

    useEffect(() => {
        return () => {
            if (animationTimeoutRef.current)
                window.clearTimeout(animationTimeoutRef.current)
        }
    }, [])

    useEffect(() => {
        if (!totalTabs) return
        if (activeIndex >= totalTabs || displayIndex >= totalTabs) {
            setActiveIndex(0)
            setDisplayIndex(0)
        }
    }, [activeIndex, displayIndex, totalTabs])

    const triggerAnimation = useCallback(() => {
        if (!animationEnabled) return
        setIsAnimating(true)
        if (animationTimeoutRef.current)
            window.clearTimeout(animationTimeoutRef.current)
        animationTimeoutRef.current = window.setTimeout(
            () => setIsAnimating(false),
            ANIMATION_KICK_MS,
        )
    }, [animationEnabled])

    const requestSwitch = useCallback(
        (nextIndex: number, opts?: { focus?: boolean }) => {
            if (!totalTabs) return
            const safeIndex = clampIndex(nextIndex, totalTabs)
            setActiveIndex(safeIndex)
            setDisplayIndex(safeIndex)
            triggerAnimation()

            if (opts?.focus) {
                // Next tick so state applies before focusing
                window.setTimeout(
                    () => tabButtonRefs.current[safeIndex]?.focus(),
                    0,
                )
            }
        },
        [totalTabs, triggerAnimation],
    )

    useEffect(() => {
        if (!animationEnabled || isPaused || totalTabs <= 1) return
        const interval = window.setInterval(
            () => requestSwitch(activeIndex + 1),
            ROTATION_MS,
        )
        return () => window.clearInterval(interval)
    }, [activeIndex, animationEnabled, isPaused, requestSwitch, totalTabs])

    const positions = useMemo(() => {
        if (!totalTabs) return []
        const start = ANGLE_START
        const end = ANGLE_END
        const step = totalTabs === 1 ? 0 : (end - start) / (totalTabs - 1)

        return tabs.map((_, idx) => {
            const angle = (start + step * idx) * (Math.PI / 180)
            return {
                left: ARC_CENTER_X + ARC_RADIUS * Math.cos(angle),
                top: ARC_CENTER_Y + ARC_RADIUS * Math.sin(angle),
            }
        })
    }, [tabs, totalTabs])

    const arcPathD = useMemo(() => {
        // SVG arc from start->end
        const toRad = (deg: number) => (deg * Math.PI) / 180
        const sx = ARC_CENTER_X + ARC_RADIUS * Math.cos(toRad(ANGLE_START))
        const sy = ARC_CENTER_Y + ARC_RADIUS * Math.sin(toRad(ANGLE_START))
        const ex = ARC_CENTER_X + ARC_RADIUS * Math.cos(toRad(ANGLE_END))
        const ey = ARC_CENTER_Y + ARC_RADIUS * Math.sin(toRad(ANGLE_END))
        // large-arc-flag=0 (we want a short arc), sweep-flag=1
        return `M ${sx} ${sy} A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 1 ${ex} ${ey}`
    }, [])

    const displayTab = tabs[displayIndex] || tabs[0]
    const phoneAsset = displayTab?.image // uses the tab image as the centered “phone” visual

    const onTablistKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (totalTabs <= 1) return
            const key = e.key

            if (key === 'ArrowUp' || key === 'ArrowLeft') {
                e.preventDefault()
                requestSwitch(activeIndex - 1, { focus: true })
            }
            if (key === 'ArrowDown' || key === 'ArrowRight') {
                e.preventDefault()
                requestSwitch(activeIndex + 1, { focus: true })
            }
            if (key === 'Home') {
                e.preventDefault()
                requestSwitch(0, { focus: true })
            }
            if (key === 'End') {
                e.preventDefault()
                requestSwitch(totalTabs - 1, { focus: true })
            }
        },
        [activeIndex, requestSwitch, totalTabs],
    )

    if (!heading && !tabs.length) return null

    return (
        <section
            id={anchorId || undefined}
            className={['relative overflow-hidden px-4 py-16', className]
                .filter(Boolean)
                .join(' ')}
            // Allow CMS override (can be a hex). Default uses theme tokens (no hardcoded hex).
            style={background ? { backgroundColor: background } : undefined}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Default background (only when CMS background is not set) */}
            {!background ? (
                <div
                    className="absolute inset-0 bg-gradient-to-br from-darkest_blue via-dark_blue_3 to-dark_blue"
                    aria-hidden="true"
                />
            ) : null}

            {/* Soft glow accents */}
            <div
                className="pointer-events-none absolute inset-0 opacity-70"
                aria-hidden="true"
            >
                <div className="absolute -right-24 -top-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute -left-10 -bottom-24 h-80 w-80 rounded-full bg-light_blue/10 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(24,178,232,0.18),transparent_55%)]" />
            </div>

            <div className="mp-container relative z-10">
                <div className="mx-auto max-w-3xl text-center">
                    {heading ? (
                        <h2 className="mp-h2 font-semibold text-white">
                            {heading}
                        </h2>
                    ) : null}
                    {subheading ? (
                        <p className="mp-body mt-4 text-white/70">
                            {subheading}
                        </p>
                    ) : null}
                </div>

                {/* Desktop: orbit (left) + phone (center) + content (right) */}
                <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(320px,0.9fr)_minmax(220px,0.7fr)_minmax(320px,1fr)]">
                    {/* Orbit tabs (desktop) */}
                    <div className="relative mx-auto hidden h-[360px] w-[360px] md:block lg:mx-0">
                        <svg
                            className="absolute inset-0 h-full w-full"
                            viewBox={`0 0 ${ORBIT_W} ${ORBIT_H}`}
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                        >
                            <path
                                d={arcPathD}
                                stroke="rgba(255,255,255,0.25)"
                                strokeWidth="1.5"
                            />
                            <path
                                d={arcPathD}
                                stroke="rgba(24,178,232,0.35)"
                                strokeWidth="1"
                                transform={`scale(0.88) translate(${(ORBIT_W * 0.12) / 2} ${(ORBIT_H * 0.12) / 2})`}
                            />
                        </svg>

                        <ul
                            className="relative h-full w-full"
                            role="tablist"
                            aria-label={heading || 'Circular tabs'}
                            onKeyDown={onTablistKeyDown}
                        >
                            {tabs.map((tab, index) => {
                                const isActive = index === activeIndex
                                const position = positions[index]
                                if (!position) return null

                                return (
                                    <li
                                        key={tab._key || tab.label || index}
                                        className="absolute"
                                        style={{
                                            left: `${position.left}px`,
                                            top: `${position.top}px`,
                                            transform: 'translate(-100%, -50%)',
                                        }}
                                    >
                                        <button
                                            ref={(el) => {
                                                tabButtonRefs.current[index] =
                                                    el
                                            }}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            tabIndex={isActive ? 0 : -1}
                                            className="group flex items-center gap-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-light_blue focus-visible:ring-offset-2 focus-visible:ring-offset-darkest_blue"
                                            onClick={() => requestSwitch(index)}
                                        >
                                            <span
                                                className={[
                                                    'relative flex h-3 w-3 items-center justify-center rounded-full border transition',
                                                    isActive
                                                        ? 'border-white bg-white'
                                                        : 'border-white/40 bg-white/20',
                                                ].join(' ')}
                                                aria-hidden="true"
                                            >
                                                {isActive ? (
                                                    <span className="h-1.5 w-1.5 rounded-full bg-darkest_blue" />
                                                ) : null}
                                            </span>

                                            <span
                                                className={[
                                                    'text-sm font-medium transition-colors',
                                                    isActive
                                                        ? 'text-white'
                                                        : 'text-white/35 group-hover:text-white/60',
                                                ].join(' ')}
                                            >
                                                {tab.label || tab.title}
                                            </span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    {/* Phone visual (center) */}
                    <div className="relative mx-auto w-full max-w-[260px]">
                        <div className="rounded-[26px] bg-white/10 p-3 shadow-[0_30px_80px_rgba(8,16,48,0.45)] backdrop-blur-sm">
                            <div className="rounded-[22px] bg-white p-3 shadow-[0_18px_40px_rgba(10,22,60,0.30)]">
                                {phoneAsset ? (
                                    <SanityImage
                                        asset={phoneAsset}
                                        alt={
                                            phoneAsset?.alt ||
                                            displayTab?.title ||
                                            ''
                                        }
                                        className="h-full w-full rounded-[16px] object-contain"
                                    />
                                ) : (
                                    <div className="flex aspect-[9/16] w-full items-center justify-center rounded-[16px] bg-background_light_blue text-main_text">
                                        Add a tab image
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Content (right) */}
                    <div className="relative">
                        <div
                            role="tabpanel"
                            aria-live="polite"
                            className={[
                                'transition-all duration-500 ease-out',
                                animationEnabled
                                    ? isAnimating
                                        ? 'translate-y-6 opacity-0'
                                        : 'translate-y-0 opacity-100'
                                    : 'opacity-100',
                            ].join(' ')}
                        >
                            <div className="text-white">
                                {displayTab?.title ? (
                                    <h3 className="mp-h3-semi">
                                        {displayTab.title}
                                    </h3>
                                ) : null}
                                {displayTab?.body ? (
                                    <div className="mt-4 max-w-prose text-white/75">
                                        <Wysiwyg
                                            content={displayTab.body as any}
                                        />
                                    </div>
                                ) : null}
                            </div>
                        </div>
                    </div>

                    {/* Mobile: pill tabs + content (kept) */}
                    <div className="lg:hidden">
                        <div
                            className="flex flex-wrap items-center justify-center gap-3"
                            role="tablist"
                            aria-label={heading || 'Circular tabs'}
                            onKeyDown={onTablistKeyDown}
                        >
                            {tabs.map((tab, index) => {
                                const isActive = index === activeIndex
                                return (
                                    <button
                                        key={tab._key || tab.label || index}
                                        ref={(el) => {
                                            tabButtonRefs.current[index] = el
                                        }}
                                        type="button"
                                        role="tab"
                                        aria-selected={isActive}
                                        tabIndex={isActive ? 0 : -1}
                                        className={[
                                            'rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none',
                                            'focus-visible:ring-2 focus-visible:ring-light_blue focus-visible:ring-offset-2 focus-visible:ring-offset-darkest_blue',
                                            isActive
                                                ? 'border-white/70 text-white'
                                                : 'border-white/20 text-white/55 hover:border-white/35',
                                        ].join(' ')}
                                        onClick={() => requestSwitch(index)}
                                    >
                                        {tab.label || tab.title}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CircularTabsBlock
