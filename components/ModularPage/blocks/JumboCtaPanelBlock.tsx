import SanityImage from 'components/SanityImage'
import type { JumboCtaPanelBlockType } from 'lib/types'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'

const HubSpotForm = dynamic(
    () => import('components/HubspotForm/HubSpotForm'),
    { ssr: false },
)

interface Props {
    block: JumboCtaPanelBlockType
}

const JumboCtaPanelBlock = ({ block }: Props) => {
    const safeBlock = block || ({} as JumboCtaPanelBlockType)
    const {
        anchorId,
        theme = 'dark',
        heading,
        subheading,
        image,
        formId,
        className,
    } = safeBlock

    const formTargetId = useMemo(
        () => `jumbo-cta-form-${block?._key || 'default'}`,
        [block?._key],
    )

    if (!formId) return null

    const isDark = theme === 'dark'

    const cardBg = isDark
        ? 'bg-dark_blue text-white dark-mode'
        : 'bg-background_light_blue light-mode'
    const titleColor = isDark ? 'text-white' : 'text-darkest_blue'
    const bodyColor = isDark ? 'text-white' : 'text-main_text'
    const formScopeClass = isDark ? 'jumbo-cta-dark' : 'jumbo-cta-light'
    const formContainerClass = `${formScopeClass} w-full bg-transparent p-0 rounded-none`

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
        >
            <div className="mp-container">
                <div
                    className={`flex flex-col laptop:grid laptop:grid-cols-12 overflow-hidden rounded-[32px] ${cardBg}`}
                >
                    {image && (
                        <div className="relative hidden laptop:block laptop:col-span-5 flex-col-5">
                            <SanityImage
                                asset={image}
                                alt={image?.alt || ''}
                                width={640}
                                height={800}
                                loading="lazy"
                                className="rounded-xl h-full w-full object-cover"
                            />
                        </div>
                    )}

                    <div className="flex flex-col gap-4 px-6 py-8 tab:px-10 tab:py-12 tab:col-span-7">
                        <div className="desktop:max-w-[620px] max-auto">
                            <div className="space-y-3">
                                {heading && (
                                    <h2
                                        className={`mp-h3 font-semibold ${titleColor}`}
                                    >
                                        {heading}
                                    </h2>
                                )}
                                {subheading && (
                                    <p className={`mp-body ${bodyColor}`}>
                                        {subheading}
                                    </p>
                                )}
                            </div>
                            <div className="mt-4">
                                <HubSpotForm
                                    formId={formId}
                                    targetId={formTargetId}
                                    twoColumn
                                    className={formContainerClass}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <style jsx global>{`
                .${formScopeClass} .hbspt-form {
                    color: ${isDark ? '#ffffff' : '#0f172a'};
                }
                .${formScopeClass} .hs-form-field label,
                .${formScopeClass} .hs-form-field label * {
                    color: ${isDark ? 'rgba(255,255,255,0.85)' : '#0f172a'};
                }
                .${formScopeClass} .hs-input:not([type='checkbox']) {
                    border: 1px solid
                        ${isDark ? 'rgba(255,255,255,0.45)' : '#cbd5e1'};
                    background: ${isDark
                        ? 'rgba(255,255,255,0.05)'
                        : '#ffffff'};
                    color: ${isDark ? '#ffffff' : '#0f172a'} !important;
                    padding: 12px 14px !important;
                    border-radius: 10px;
                }
                .${formScopeClass} .hs-input::placeholder {
                    color: ${isDark
                        ? 'rgba(226,232,240,0.75)'
                        : '#94a3b8'} !important;
                }
                .${formScopeClass} .hs-input:focus {
                    outline: 2px solid ${isDark ? '#18B2E8' : '#004F9E'};
                    border-color: transparent;
                }
                .${formScopeClass} .hs-form-required {
                    color: #e9580c;
                }
                .${formScopeClass} .hs-button.primary {
                    background: #e9580c;
                    color: #ffffff;
                    padding: 12px 20px;
                    border-radius: 9999px;
                    font-weight: 600;
                }
                .${formScopeClass} .hs-button.primary:hover {
                    background: #d13f00;
                }
                .${formScopeClass} .legal-consent-container {
                    color: ${isDark ? 'rgba(255,255,255,0.8)' : '#475569'};
                }
                .${formScopeClass} .hs_submit.hs-submit {
                    text-align: center;
                }
                .${formScopeClass} .submitted-message {
                    text-align: left;
                    margin-top: 32px;
                }
                .${formScopeClass} .submitted-message h1 {
                    font-size: clamp(24px, 3vw, 32px);
                    line-height: 1.2;
                    margin-bottom: 6px;
                    font-weight: 700;
                }
                .${formScopeClass} .submitted-message h2 {
                    font-size: clamp(18px, 2.4vw, 22px);
                    line-height: 1.35;
                    margin-bottom: 10px;
                    font-weight: 600;
                }
                .${formScopeClass} .submitted-message p {
                    font-size: 16px;
                    line-height: 1.6;
                    margin: 0;
                }
                .jumbo-cta-dark .submitted-message * {
                    color: #ffffff !important;
                }
            `}</style>
        </section>
    )
}

export default JumboCtaPanelBlock
