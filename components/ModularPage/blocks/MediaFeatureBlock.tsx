import HubSpotForm from 'components/HubspotForm/HubSpotForm'
import SanityImage from 'components/SanityImage'
import StyleguideButton from 'components/Styleguide/StyleguideButton'
import Wysiwyg from 'components/Wysiwyg'
import type { MediaFeatureBlockType } from 'lib/types'
import { useEffect, useMemo, useState } from 'react'

interface Props {
    block: MediaFeatureBlockType
}

const styles = `
    .dark-mode .feature-body p {
        color: #fff !important;
    }
    .dark-mode .feature-body p strong {
        color: #18B2E8 !important;
    }
`

const MediaFeatureBlock = ({ block }: Props) => {
    const safeBlock = block ?? ({} as MediaFeatureBlockType)
    const safeKey = block?._key || 'media-feature'

    const {
        anchorId,
        className,
        background,
        theme = 'dark',
        eyebrow,
        heading,
        body,
        media,
        patternImage,
        popup,
        cta,
    } = safeBlock

    const isDark = theme === 'dark'
    const sectionClass = isDark ? 'dark-mode' : 'light-mode'
    const headingClass = isDark ? 'text-white' : 'text-main_text'
    const eyebrowClass = isDark ? 'text-light_blue' : 'text-orange'
    const bodyClass = isDark ? 'text-white/90' : 'text-main_text'
    // const panelClass = isDark
    //     ? 'border-white/15 bg-white/5'
    //     : 'border-slate-100 bg-white'

    const isVideo = media?.mediaType === 'video' && media?.videoUrl
    const hasMedia = Boolean(isVideo || media?.image)
    const popupEnabled = Boolean(popup?.hubspotFormId && popup?.youtubeUrl)
    const ctaLabel = cta?.label?.trim()
    const showCta = Boolean(ctaLabel && popupEnabled)
    const [isPopupOpen, setIsPopupOpen] = useState(false)
    const [formSubmitted, setFormSubmitted] = useState(false)
    const hubspotTargetId = useMemo(
        () => `media-feature-form-${safeKey}`,
        [safeKey],
    )

    const getYouTubeVideoId = (url?: string) => {
        if (!url) return null
        const match = url.match(
            /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/,
        )
        return match?.[1] || null
    }

    const youtubeEmbedUrl = useMemo(() => {
        if (!popup?.youtubeUrl) return ''
        const id = getYouTubeVideoId(popup.youtubeUrl)
        return id ? `https://www.youtube.com/embed/${id}` : popup.youtubeUrl
    }, [popup?.youtubeUrl])

    useEffect(() => {
        if (!isPopupOpen) return

        const previousOverflow = document.body.style.overflow
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsPopupOpen(false)
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isPopupOpen])

    const handleOpenPopup = () => {
        if (!popupEnabled) return
        setFormSubmitted(false)
        setIsPopupOpen(true)
    }

    const renderMedia = () => {
        if (isVideo && media?.videoUrl) {
            const isMp4 = /\.mp4($|\?)/i.test(media.videoUrl)
            const isWebm = /\.webm($|\?)/i.test(media.videoUrl)

            return (
                <div className="relative w-full overflow-hidden bg-black/10 pt-[56.25%] desktop:h-[700px] desktop:w-[526px] desktop:pt-0">
                    {isMp4 || isWebm ? (
                        <video
                            className="absolute inset-0 h-full w-full object-contain"
                            autoPlay
                            loop
                            muted
                            playsInline
                        >
                            <source src={media.videoUrl} />
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <iframe
                            src={media.videoUrl}
                            title={heading}
                            className="absolute inset-0 h-full w-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    )}
                    {popupEnabled && (
                        <button
                            type="button"
                            className="absolute inset-0 flex items-center justify-center"
                            onClick={handleOpenPopup}
                            aria-label="Open video popup"
                        >
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-dark_blue shadow-lg transition hover:scale-105">
                                <svg
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    className="h-7 w-7 translate-x-0.5"
                                    fill="currentColor"
                                >
                                    <path d="M8 5v14l11-7-11-7z" />
                                </svg>
                            </span>
                        </button>
                    )}
                </div>
            )
        }

        if (media?.image) {
            return (
                <div className="overflow-hidden">
                    <SanityImage
                        asset={media.image}
                        alt={media.image.alt || heading}
                        className="h-full w-full object-cover"
                    />
                </div>
            )
        }

        return null
    }

    if (!block) return null

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: styles }} />
            <section
                id={anchorId || undefined}
                className={[
                    'px-4',
                    'position-relative',
                    'pt-12 laptop:pt-20',
                    sectionClass,
                    className,
                ]
                    .filter(Boolean)
                    .join(' ')}
                style={background ? { backgroundColor: background } : undefined}
            >
                <div className="mp-container">
                    <div className="mp-row items-start laptop:items-center laptop:justify-between laptop:flex-nowrap">
                        <div className="flex w-full flex-col gap-5 laptop:mp-col-6">
                            {eyebrow && (
                                <p
                                    className={`eyebrow mp-p1-semi tracking-wide ${eyebrowClass}`}
                                >
                                    {eyebrow}
                                </p>
                            )}
                            <h1
                                className={`page-heading mp-h2 font-semibold ${headingClass}`}
                            >
                                {heading}
                            </h1>
                            {body && (
                                <div className={`feature-body ${bodyClass}`}>
                                    <Wysiwyg content={body as any} />
                                </div>
                            )}
                            {showCta && (
                                <div>
                                    <StyleguideButton
                                        text={ctaLabel as string}
                                        variant="primary"
                                        onClick={handleOpenPopup}
                                        ariaLabel={ctaLabel as string}
                                    />
                                </div>
                            )}
                        </div>

                        {(hasMedia || patternImage) && (
                            <div
                                className={[
                                    'relative z-10 w-full overflow-hidden px-4 laptop:px-6 laptop:mp-col-5',
                                ].join(' ')}
                            >
                                <div className="relative">{renderMedia()}</div>
                            </div>
                        )}
                    </div>
                </div>
                {patternImage && (
                    <div className="pointer-events-none hidden laptop:block absolute inset-0">
                        <SanityImage
                            asset={patternImage}
                            alt={patternImage.alt || ''}
                            className="object-cover opacity-40"
                            style={{
                                width: '50%',
                                right: '20px',
                                height: '100%',
                                zIndex: 0,
                                position: 'absolute',
                                bottom: '0',
                                top: '0',
                                left: 'auto',
                            }}
                            aria-hidden={patternImage.alt ? undefined : true}
                        />
                    </div>
                )}
            </section>
            {isPopupOpen && popupEnabled && (
                <div
                    className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/60 px-4 py-6"
                    onClick={() => setIsPopupOpen(false)}
                >
                    <div
                        className="relative w-full max-w-5xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            className="absolute right-4 top-4 mp-h7 text-slate-500 transition hover:text-dark_blue"
                            onClick={() => setIsPopupOpen(false)}
                            aria-label="Close popup"
                        >
                            x
                        </button>

                        <div className="flex flex-col gap-6">
                            <h3 className="mp-h6 font-semibold text-main_text">
                                {popup?.title || heading}
                            </h3>
                            {popup?.description && (
                                <p className="mp-p2 text-slate-600">
                                    {popup.description}
                                </p>
                            )}
                            <div
                                className={`grid gap-6 ${!formSubmitted && popup?.image ? 'laptop:grid-cols-[1.1fr_0.9fr]' : ''}`}
                            >
                                {!formSubmitted ? (
                                    <div className="flex flex-col gap-4">
                                        {popup?.hubspotFormId && (
                                            <HubSpotForm
                                                formId={popup.hubspotFormId}
                                                targetId={hubspotTargetId}
                                                onSubmitted={() =>
                                                    setFormSubmitted(true)
                                                }
                                                twoColumn
                                            />
                                        )}
                                    </div>
                                ) : (
                                    <div className="relative overflow-hidden rounded-xl bg-black pt-[56.25%] laptop:col-span-2">
                                        <iframe
                                            src={youtubeEmbedUrl}
                                            title={`${heading} video`}
                                            className="absolute inset-0 h-full w-full"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        />
                                    </div>
                                )}

                                {!formSubmitted && popup?.image && (
                                    <div className="hidden laptop:block">
                                        <SanityImage
                                            asset={popup.image}
                                            alt={
                                                popup.image.alt ||
                                                popup?.title ||
                                                heading
                                            }
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default MediaFeatureBlock
