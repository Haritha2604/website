import Wysiwyg from 'components/Wysiwyg'
import type { RichTextBlockType } from 'lib/types'

interface Props {
    block: RichTextBlockType
}

const layoutClass = {
    default: 'mp-container',
    narrow: 'mp-container max-w-2xl',
    full: 'mp-container w-full',
}

const RichTextBlock = ({ block }: Props) => {
    if (!block?.body) return null

    const {
        anchorId,
        heading,
        eyebrow,
        layout = 'default',
        background,
        body,
        className,
    } = block

    return (
        <section
            id={anchorId || undefined}
            className={['px-4', 'py-[40px]', 'desktop:py-[60px]', className]
                .filter(Boolean)
                .join(' ')}
            style={{ backgroundColor: background || 'white' }}
        >
            <div className={layoutClass[layout]}>
                {eyebrow && (
                    <p className="mb-2 mp-p3-semi uppercase tracking-wide text-orange">
                        {eyebrow}
                    </p>
                )}
                {heading && (
                    <h2 className="mp-h2 mb-6 font-semibold text-main_text">
                        {heading}
                    </h2>
                )}
                <Wysiwyg content={body as any} />
            </div>
        </section>
    )
}

export default RichTextBlock
