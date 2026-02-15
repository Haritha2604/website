import { CheckmarkIcon } from '@sanity/icons'
import SanityImage from 'components/SanityImage'
import type { BenefitsBlockType } from 'lib/types'

interface Props {
    block: BenefitsBlockType
}

const CheckIcon = () => (
    <span className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E0F0FF] text-dark_blue">
        <CheckmarkIcon className="h-4 w-4 text-[#0A4ABF]" />
    </span>
)

const BenefitsBlock = ({ block }: Props) => {
    if (!block) return null

    const {
        anchorId,
        background,
        eyebrow,
        heading,
        description,
        illustration,
        benefits,
        className,
    } = block

    const hasList = Boolean(benefits?.length)

    if (!heading && !hasList && !illustration) return null

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container grid gap-10 laptop:grid-cols-2 laptop:items-center">
                <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center rounded-[32px] bg-gradient-to-br from-[#F8FBFF] via-[#F0F5FF] to-[#E1ECFF] p-4">
                    {illustration ? (
                        <SanityImage asset={illustration} showCaption={false} />
                    ) : (
                        <div className="aspect-[4/3] w-full rounded-[24px] bg-slate-100" />
                    )}
                </div>

                <div>
                    {eyebrow && (
                        <p className="mb-3 mp-p3-semi uppercase tracking-wide text-orange">
                            {eyebrow}
                        </p>
                    )}
                    {heading && (
                        <h2 className="mp-h2 font-semibold text-main_text">
                            {heading}
                        </h2>
                    )}
                    {description && (
                        <p className="mp-body mt-4 text-sap_grey">
                            {description}
                        </p>
                    )}

                    {hasList ? (
                        <ul className="mt-6 flex flex-col gap-4">
                            {benefits?.map((benefit) => (
                                <li
                                    key={benefit._key || benefit.title}
                                    className="flex gap-4"
                                >
                                    <CheckIcon />
                                    <div>
                                        <p className="mp-p2-semi">
                                            {benefit.title}
                                        </p>
                                        {benefit.description && (
                                            <p className="mp-p3 text-dark_blue">
                                                {benefit.description}
                                            </p>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </div>
            </div>
        </section>
    )
}

export default BenefitsBlock
