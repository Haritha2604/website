import {
    PortableText,
    type PortableTextReactComponents,
} from '@portabletext/react'
import { CheckmarkIcon } from '@sanity/icons'
import SanityImage from 'components/SanityImage'
import type { DualBenefitsBlockType } from 'lib/types'

interface Props {
    block: DualBenefitsBlockType
}

const CheckIcon = () => (
    <span className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#E0F0FF] text-dark_blue">
        <CheckmarkIcon className="h-4 w-4 text-dark_blue" />
    </span>
)

const portableTextComponents: Partial<PortableTextReactComponents> = {
    block: {
        normal: ({ children }) => (
            <p className="mp-p3 text-main_text">{children}</p>
        ),
    },
}

const DualBenefitsBlock = ({ block }: Props) => {
    if (!block?.columns?.length) return null
    const { anchorId, background, columns, className } = block

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={background ? { backgroundColor: background } : undefined}
        >
            <div className="mp-container grid gap-8 laptop:grid-cols-2">
                {columns?.map((column) => (
                    <article
                        key={column._key || column.title}
                        className="flex h-full flex-col rounded-[32px] border border-slate-200 bg-white p-8 text-left"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            {column.icon ? (
                                <div className="h-12 w-12 overflow-hidden rounded-full bg-background_light_blue p-2">
                                    <SanityImage
                                        asset={column.icon}
                                        showCaption={false}
                                    />
                                </div>
                            ) : null}
                            {column.badge ? (
                                <span className="mp-p3-semi uppercase tracking-wide text-dark_blue">
                                    {column.badge}
                                </span>
                            ) : null}
                        </div>
                        {column.thumbnail ? (
                            <div className="mb-5 overflow-hidden rounded-[24px]">
                                <SanityImage
                                    asset={column.thumbnail}
                                    showCaption={false}
                                />
                            </div>
                        ) : null}
                        {column.title ? (
                            <h3 className="mp-h3-semi font-semibold text-main_text">
                                {column.title}
                            </h3>
                        ) : null}
                        {column.description ? (
                            <p className="mp-body mt-3 text-main_text">
                                {column.description}
                            </p>
                        ) : null}
                        {column.benefits?.length ? (
                            <ul className="mt-6 flex flex-col gap-4">
                                {column.benefits.map((benefit, index) => (
                                    <li
                                        key={`${column._key}-benefit-${index}`}
                                        className="flex gap-4"
                                    >
                                        <CheckIcon />
                                        <PortableText
                                            value={[benefit] as any}
                                            components={portableTextComponents}
                                        />
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </article>
                ))}
            </div>
        </section>
    )
}

export default DualBenefitsBlock
