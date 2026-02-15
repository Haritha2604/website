import HubSpotForm from 'components/HubspotForm/HubSpotForm'
import SanityImage from 'components/SanityImage'
import type { BuilderButton } from 'lib/types'
import { useEffect, useState } from 'react'

interface BuilderPopupProps {
    activeButton: BuilderButton | null
    hubspotTargetId: string
    formSubmitted: boolean
    onClose: () => void
    onSubmitted: () => void
    titleFallback?: string
}

export const useBuilderPopup = (idPrefix: string) => {
    const [activePopup, setActivePopup] = useState<BuilderButton | null>(null)
    const [formSubmitted, setFormSubmitted] = useState(false)
    const [hubspotTargetId, setHubspotTargetId] = useState(
        `${idPrefix}-popup-form`,
    )

    const openPopup = (button: BuilderButton) => {
        if (!button.popup) return
        setFormSubmitted(false)
        const safeLabel = button.label
            ? button.label.replace(/[^a-zA-Z0-9]+/g, '-').toLowerCase()
            : 'popup'
        setHubspotTargetId(
            `${idPrefix}-popup-${button._key || safeLabel || 'popup'}`,
        )
        setActivePopup(button)
    }

    const closePopup = () => {
        setActivePopup(null)
        setFormSubmitted(false)
    }

    return {
        activePopup,
        formSubmitted,
        hubspotTargetId,
        openPopup,
        closePopup,
        setFormSubmitted,
    }
}

export const BuilderPopup = ({
    activeButton,
    hubspotTargetId,
    formSubmitted,
    onClose,
    onSubmitted,
    titleFallback,
}: BuilderPopupProps) => {
    const popup = activeButton?.popup

    useEffect(() => {
        if (!popup) return

        const previousOverflow = document.body.style.overflow
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose()
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [popup, onClose])

    if (!popup) return null

    const shouldRedirect =
        popup.thankYouBehavior === 'redirect' && !!popup.thankYouRedirectUrl
    const shouldDownload =
        popup.thankYouBehavior === 'download' && !!popup.thankYouDownloadUrl
    const showThankYou =
        !shouldRedirect &&
        (popup.type !== 'hubspotForm' || formSubmitted || !popup.hubspotFormId)
    const hasPopupImage = Boolean(popup.image)

    const triggerDownload = (url: string) => {
        const anchor = document.createElement('a')
        anchor.href = url
        anchor.target = '_blank'
        anchor.rel = 'noopener noreferrer'
        anchor.download = ''
        document.body.appendChild(anchor)
        anchor.click()
        document.body.removeChild(anchor)
    }

    const handleSubmitted = () => {
        if (shouldDownload && popup.thankYouDownloadUrl) {
            triggerDownload(popup.thankYouDownloadUrl)
        }
        if (shouldRedirect && popup.thankYouRedirectUrl) {
            window.location.href = popup.thankYouRedirectUrl
            return
        }
        onSubmitted()
    }

    return (
        <div
            className="fixed inset-0 z-[1001] flex items-center justify-center bg-black/60 px-4 py-6"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-5xl rounded-2xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="absolute right-4 top-4 mp-h7 text-slate-500 transition hover:text-dark_blue"
                    onClick={onClose}
                    aria-label="Close popup"
                >
                    x
                </button>

                <div className="flex flex-col gap-4 laptop:gap-6">
                    {(popup.title || activeButton?.label) && (
                        <h3 className="mp-h7 font-semibold text-main_text">
                            {popup.title || activeButton?.label}
                        </h3>
                    )}
                    {popup.description && (
                        <p className="mp-p3 text-slate-600">
                            {popup.description}
                        </p>
                    )}

                    <div
                        className={`grid gap-6 ${hasPopupImage ? 'laptop:grid-cols-[1.1fr_0.9fr]' : ''}`}
                    >
                        <div className="flex flex-col gap-4">
                            {popup.type === 'hubspotForm' &&
                                popup.hubspotFormId && (
                                    <div className="mt-2">
                                        {formSubmitted ? (
                                            <h3 className="rounded-lg p-4 mp-p2-semi font-bold">
                                                {popup.thankYouMessage ||
                                                    'Thank you! We have received your submission.'}
                                            </h3>
                                        ) : (
                                            <HubSpotForm
                                                formId={popup.hubspotFormId}
                                                targetId={hubspotTargetId}
                                                onSubmitted={handleSubmitted}
                                                twoColumn
                                            />
                                        )}
                                    </div>
                                )}

                            {popup.type === 'youtube' && popup.embedUrl && (
                                <div className="relative mt-2 overflow-hidden rounded-xl bg-black pt-[56.25%] laptop:col-span-2">
                                    <iframe
                                        src={popup.embedUrl}
                                        title={
                                            popup.title ||
                                            activeButton?.label ||
                                            titleFallback ||
                                            ''
                                        }
                                        className="absolute inset-0 h-full w-full"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            )}

                            {popup.thankYouMessage &&
                                showThankYou &&
                                popup.type !== 'hubspotForm' && (
                                    <div className="mt-2 rounded-lg bg-green-50 p-4 text-green-800">
                                        {popup.thankYouMessage}
                                    </div>
                                )}
                        </div>

                        {popup.image && (
                            <div className="hidden laptop:block">
                                <SanityImage
                                    asset={popup.image}
                                    alt={
                                        popup.image.alt ||
                                        popup.title ||
                                        activeButton?.label ||
                                        titleFallback ||
                                        ''
                                    }
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
