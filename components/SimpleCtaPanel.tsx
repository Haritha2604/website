import { Button } from 'components'
import { BuilderPopup, useBuilderPopup } from 'components/ModularPage/BuilderPopup'
import { builderButtonToProps } from 'components/ModularPage/utils'
import type { BuilderButton, SimpleCtaPanelType } from 'lib/types'

interface SimpleCtaPanelProps {
  panel?: SimpleCtaPanelType
}

const sc = {
  section: (bg?: string, isWide?: boolean) => {
    const baseBg = bg === 'dark' ? 'bg-dark_blue text-white' : 'bg-background_light_blue'
    if (isWide) {
      return `relative w-screen px-4 ${baseBg}`
    }
    return `max-w-[800px] mx-auto rounded-lg p-6 ${baseBg}`
  },
  container: (isWide?: boolean) =>
    isWide
      ? 'mx-auto flex w-full max-w-[1400px] flex-col items-center justify-center gap-6 py-14 text-center laptop:py-20'
      : 'grid grid-cols-1 tab:grid-cols-[1fr_auto] gap-4 items-center',
  content: (isWide?: boolean) => (isWide ? 'w-full flex flex-col gap-4' : 'w-full'),
  title: (bg?: string, isWide?: boolean) => {
    const colorClass = bg === 'dark' ? 'text-white' : ''
    const sizeClass = isWide
      ? 'text-[31px] tab:text-[38px] laptop:text-[48px] leading-tight'
      : 'text-[22px] leading-[30px]'
    return `${sizeClass} font-semibold mb-1 ${colorClass}`
  },
  desc: (bg?: string, isWide?: boolean) => {
    const colorClass = bg === 'dark' ? 'text-white' : 'text-grey_2'
    const sizeClass = isWide ? 'text-lg laptop:text-xl mx-auto max-w-[600px]' : 'text-base'
    return `${sizeClass} ${colorClass}`
  },
  button: (isWide?: boolean) =>
    isWide ? 'mt-2 flex justify-center' : 'w-full tab:w-auto mt-4 tab:mt-0 tab:ml-6 flex-shrink-0',
}

export default function SimpleCtaPanel({ panel }: SimpleCtaPanelProps) {
  const { activePopup, formSubmitted, hubspotTargetId, openPopup, closePopup, setFormSubmitted } =
    useBuilderPopup('simple-cta')

  if (!panel) return null
  const { title, description, background, buttons, cta, variant = 'standard' } = panel

  const resolvedButtons: BuilderButton[] = buttons?.length
    ? buttons
    : cta?.label
      ? [
          {
            _key: 'simple-cta-legacy',
            label: cta.label,
            href: cta.url,
            style: 'primary',
            isExternal: cta.openInNewTab,
          },
        ]
      : []
  const isWide = variant === 'wide'
  const fullBleedStyle = isWide
    ? {
        marginLeft: 'calc(50% - 50vw)',
        marginRight: 'calc(50% - 50vw)',
      }
    : undefined

  return (
    <section className={sc.section(background, isWide)} style={fullBleedStyle}>
      {isWide && (
        <>
          <img
            src="/images/simple-cta-wide-bottom.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-0 hidden opacity-40 desktop:block"
          />
          <img
            src="/images/simple-cta-wide-top.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 z-0 hidden opacity-40 desktop:block"
          />
        </>
      )}
      <div className={`${sc.container(isWide)} ${isWide ? 'relative z-10' : ''}`}>
        <div className={sc.content(isWide)}>
          {title && <h3 className={sc.title(background, isWide)}>{title}</h3>}
          {description && <p className={sc.desc(background, isWide)}>{description}</p>}
        </div>
        {resolvedButtons.length ? (
          <div className={sc.button(isWide)}>
            <div className="flex flex-wrap justify-center gap-3">
              {resolvedButtons.map((btn) => {
                const buttonProps = builderButtonToProps(btn)
                const usePopup = btn.openPopup && btn.popup

                return (
                  <Button
                    key={`${btn._key || btn.label}-${btn.href || 'popup'}`}
                    {...buttonProps}
                    link={usePopup ? undefined : buttonProps.link}
                    onClick={usePopup ? () => openPopup(btn) : undefined}
                  />
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
      <BuilderPopup
        activeButton={activePopup}
        hubspotTargetId={hubspotTargetId}
        formSubmitted={formSubmitted}
        onClose={closePopup}
        onSubmitted={() => setFormSubmitted(true)}
        titleFallback={title}
      />
    </section>
  )
}
