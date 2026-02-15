import SanityImage from 'components/SanityImage'
import type { TestimonialSliderBlockType } from 'lib/types'
import { useEffect, useMemo, useState } from 'react'

interface Props {
    block: TestimonialSliderBlockType
}

const quoteIcon = (
    <svg
        width="51"
        height="41"
        viewBox="0 0 51 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M15.3 0.139992L21.96 5.54C16.2 9.31999 10.98 16.52 10.44 22.28C10.62 22.28 11.88 22.1 12.78 22.1C17.82 22.1 21.42 25.88 21.42 31.28C21.42 36.5 17.28 40.82 11.88 40.82C5.94 40.82 0.72 35.96 0.72 27.14C0.72 16.16 7.02 6.07999 15.3 0.139992ZM44.1 0.139992L50.76 5.54C45 9.31999 39.96 16.52 39.24 22.28C39.42 22.28 40.68 22.1 41.58 22.1C46.62 22.1 50.4 25.88 50.4 31.28C50.4 36.5 46.08 40.82 40.68 40.82C34.74 40.82 29.52 35.96 29.52 27.14C29.52 16.16 35.82 6.07999 44.1 0.139992Z"
            fill="#18B2E8"
        />
    </svg>
)
const leftArrowIcon = (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M20 12H4M4 12L10 18M4 12L10 6"
            stroke="#18B2E8"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
)
const rightArrowIcon = (
    <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M4 12H20M20 12L14 6M20 12L14 18"
            stroke="#18B2E8"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
)
const TestimonialSliderBlock = ({ block }: Props) => {
    const safeBlock = block || ({} as TestimonialSliderBlockType)
    const { anchorId, heading, includeAnimation, slides, className } = safeBlock

    const animate = includeAnimation ?? true
    const slidesSafe = useMemo(() => slides || [], [slides])
    const [current, setCurrent] = useState(0)
    const showArrows = slidesSafe.length > 1

    useEffect(() => {
        if (current > slidesSafe.length - 1) {
            setCurrent(0)
        }
    }, [slidesSafe.length, current])

    if (!slidesSafe.length) return null

    const next = () => setCurrent((prev) => (prev + 1) % slidesSafe.length)
    const prev = () =>
        setCurrent((prev) => (prev - 1 + slidesSafe.length) % slidesSafe.length)

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
        >
            <div className="mp-container">
                <div className="desktop:grid desktop:grid-cols-12">
                    <div className="relative flex flex-col items-center text-center desktop:pt-[60px] desktop:col-start-2 desktop:col-span-10">
                        {heading && (
                            <h2 className="mp-h2 mb-6 font-semibold text-slate-900">
                                {heading}
                            </h2>
                        )}

                        <div className="mb-6">{quoteIcon}</div>

                        <div className="relative w-full">
                            {showArrows && (
                                <button
                                    type="button"
                                    aria-label="Previous testimonial"
                                    onClick={prev}
                                    className="z-10 absolute left-2 top-[50px] flex h-12 w-12 items-center justify-center rounded-full bg-background_light_blue text-orange transition hover:brightness-95 tab:left-[-40px]"
                                >
                                    <span>{leftArrowIcon}</span>
                                </button>
                            )}

                            <div className="relative min-h-[350px]">
                                {slidesSafe.map((slide, idx) => {
                                    const isActive = idx === current
                                    return (
                                        <div
                                            key={slide._key || idx}
                                            className={`absolute inset-0 flex flex-col items-center px-4 transition-all duration-500 ${
                                                isActive
                                                    ? 'opacity-100 translate-y-0'
                                                    : animate
                                                      ? 'pointer-events-none translate-y-3 opacity-0'
                                                      : 'hidden'
                                            }`}
                                        >
                                            <p className="mx-auto max-w-3xl mp-p1 text-sap_grey">
                                                {slide.quote}
                                            </p>

                                            <div className="mt-4">
                                                <p className="mp-p2-semi text-main_text">
                                                    {slide.name}
                                                </p>
                                                {(slide.title ||
                                                    slide.company) && (
                                                    <p className="mp-p3 text-sap_grey">
                                                        {[
                                                            slide.title,
                                                            slide.company,
                                                        ]
                                                            .filter(Boolean)
                                                            .join(', ')}
                                                    </p>
                                                )}
                                            </div>
                                            {slide.companylogo && (
                                                <div className="mt-5 overflow-hidden">
                                                    <SanityImage
                                                        asset={
                                                            slide.companylogo
                                                        }
                                                        alt={
                                                            slide.companylogo
                                                                ?.alt || ''
                                                        }
                                                        width={200}
                                                        height={100}
                                                        loading="lazy"
                                                        className="testimonial-companylogo"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>

                            {showArrows && (
                                <button
                                    type="button"
                                    aria-label="Next testimonial"
                                    onClick={next}
                                    className="z-10 absolute right-2 top-[50px] flex h-12 w-12  items-center justify-center rounded-full bg-[#f5f6fb] text-[#f15b2a] transition hover:brightness-95 tab:right-[-40px]"
                                >
                                    <span>{rightArrowIcon}</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TestimonialSliderBlock
