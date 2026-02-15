import type { OrbitSnapBlockType, OrbitSnapItem } from 'lib/types'
import { useEffect, useMemo, useRef, useState } from 'react'

interface Props {
    block: OrbitSnapBlockType
}

const ORBIT_RADIUS = 149.191
const ORBIT_CX = 192.5
const ORBIT_CY = 190

const clamp = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max)

const easeInOutQuad = (t: number) =>
    t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

const computePosition = (angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180)
    return {
        x: ORBIT_CX + ORBIT_RADIUS * Math.cos(rad),
        y: ORBIT_CY + ORBIT_RADIUS * Math.sin(rad),
    }
}

const TextItem = ({
    item,
    align,
    active,
}: {
    item?: OrbitSnapItem
    align: 'left' | 'right'
    active: boolean
}) => {
    if (!item) return <div />

    return (
        <div
            className={`max-w-[440px] transition-all duration-700 ${
                align === 'right'
                    ? 'text-right justify-self-end'
                    : 'text-left justify-self-start'
            } ${
                active
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-40'
            }`}
        >
            {item.label && (
                <p className="mp-p1-semi text-[#18b2e8]">{item.label}</p>
            )}
            {item.title && (
                <h3 className="mt-2 mp-h6 font-semibold">{item.title}</h3>
            )}
            {item.description && (
                <p className="mt-4 mp-p2 text-slate-100/80">
                    {item.description}
                </p>
            )}
        </div>
    )
}

const OrbitSvg = ({ position }: { position: { x: number; y: number } }) => (
    <svg
        className="h-[280px] w-[280px] text-white/40 sm:h-[360px] sm:w-[360px] md:h-[420px] md:w-[420px]"
        viewBox="0 0 383 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle
            cx="192.5"
            cy="190"
            r="188.976"
            stroke="#005BAA"
            strokeWidth="2.05"
        />
        <circle
            opacity="0.4"
            cx="201"
            cy="190.5"
            r="149.191"
            stroke="#18B2E8"
            strokeWidth="1.62"
        />
        <circle
            opacity="0.2"
            cx="192.5"
            cy="190"
            r="109.407"
            stroke="#18B2E8"
            strokeWidth="1.19"
        />
        <circle
            opacity="0.2"
            cx="192.5"
            cy="190"
            r="64.6496"
            stroke="#18B2E8"
            strokeWidth="0.7"
        />
        <circle
            opacity="0.2"
            cx="192.5"
            cy="190"
            r="29.8383"
            stroke="#18B2E8"
            strokeWidth="0.32"
        />
        <circle
            cx={position.x}
            cy={position.y}
            r="10.5"
            fill="#E9580C"
            stroke="#17245F"
            strokeWidth="5"
        />
    </svg>
)

const OrbitSnapBlock = ({ block }: Props) => {
    const {
        anchorId,
        includeAnimation,
        heading,
        subheading,
        items = [],
        className,
    } = block || {}

    const animate = includeAnimation ?? true
    const contentItems = useMemo(() => (items || []).slice(0, 6), [items])
    const groups = useMemo(() => {
        const chunks: OrbitSnapItem[][] = []
        for (let i = 0; i < contentItems.length; i += 2) {
            chunks.push(contentItems.slice(i, i + 2))
        }
        return chunks
    }, [contentItems])

    const steps = Math.max(1, groups.length)
    const scrollRef = useRef<HTMLDivElement | null>(null)
    const [activeStep, setActiveStep] = useState(0)

    const angles = useMemo(() => {
        const spread = 360 / Math.max(steps, 3)
        return Array.from({ length: steps }, (_, idx) => 45 + idx * spread)
    }, [steps])

    const previousAngle = useRef(angles[0] || 0)
    const [dotPosition, setDotPosition] = useState(() =>
        computePosition(angles[0] || 45),
    )

    useEffect(() => {
        previousAngle.current = angles[0] || 45
        setDotPosition(computePosition(angles[0] || 45))
    }, [angles])

    useEffect(() => {
        const el = scrollRef.current
        if (!el) return

        const onScroll = () => {
            const height = el.clientHeight || 1
            const nextStep = clamp(
                Math.round(el.scrollTop / height),
                0,
                groups.length - 1,
            )
            setActiveStep(nextStep)
        }

        onScroll()
        el.addEventListener('scroll', onScroll, { passive: true } as any)
        return () => el.removeEventListener('scroll', onScroll)
    }, [groups.length])

    useEffect(() => {
        const targetAngle = angles[activeStep] ?? angles[0] ?? 0

        if (!animate) {
            previousAngle.current = targetAngle
            setDotPosition(computePosition(targetAngle))
            return
        }

        const startAngle = previousAngle.current
        const duration = 800
        const start = performance.now()
        let raf: number

        const stepFrame = (now: number) => {
            const progress = clamp((now - start) / duration, 0, 1)
            const eased = easeInOutQuad(progress)
            const angle = startAngle + (targetAngle - startAngle) * eased
            setDotPosition(computePosition(angle))

            if (progress < 1) {
                raf = requestAnimationFrame(stepFrame)
            } else {
                previousAngle.current = targetAngle
            }
        }

        raf = requestAnimationFrame(stepFrame)
        return () => cancelAnimationFrame(raf)
    }, [activeStep, angles, animate])

    if (!heading && !contentItems.length) return null

    return (
        <section
            id={anchorId || undefined}
            className={[
                'relative',
                'isolate',
                'overflow-hidden',
                'bg-[#0c225f]',
                'px-4',
                'py-[60px]',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <div className="pointer-events-none absolute inset-0 opacity-50">
                <div className="absolute -left-24 -top-10 h-80 w-80 rounded-full border border-[#1b3d82]/30 blur-[2px]" />
                <div className="absolute -bottom-16 -right-10 h-96 w-96 rounded-full border border-[#1b3d82]/30 blur-[2px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(24,178,232,0.12),transparent_55%)]" />
            </div>

            <div className="mp-container relative">
                <div className="mx-auto max-w-3xl text-center">
                    {heading && (
                        <h2 className="mp-h2 font-bold">
                            <span className="text-white">{heading}</span>
                        </h2>
                    )}
                    {subheading && (
                        <p className="mp-body mt-4 text-slate-100/80">
                            {subheading}
                        </p>
                    )}
                </div>

                <div className="relative mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 md:mt-14">
                    <div className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
                        <OrbitSvg position={dotPosition} />
                    </div>

                    <div
                        ref={scrollRef}
                        className="relative max-h-[82vh] scroll-smooth snap-y snap-mandatory overflow-y-auto"
                    >
                        {groups.map((pair, idx) => {
                            const [left, right] = pair
                            const isActive = activeStep === idx

                            return (
                                <div
                                    key={left?._key || right?._key || idx}
                                    className="grid min-h-[520px] snap-start items-center gap-10 px-4 py-12 md:min-h-[76vh] md:grid-cols-[1fr_420px_1fr] md:px-12"
                                >
                                    <TextItem
                                        item={left}
                                        align="right"
                                        active={isActive}
                                    />

                                    <div className="flex items-center justify-center md:hidden">
                                        <OrbitSvg position={dotPosition} />
                                    </div>

                                    <TextItem
                                        item={right}
                                        align="left"
                                        active={isActive}
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default OrbitSnapBlock
