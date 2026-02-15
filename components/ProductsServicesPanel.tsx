import { ProductsServicesPanelType } from 'lib/types'

import Button from './Button'

export default function ProductsServicesPanel({
  productServicesPanel,
}: {
  productServicesPanel: ProductsServicesPanelType
}) {
  const { heading, cards } = productServicesPanel || {
    heading: '',
    cards: [],
  }
  return (
    <>
      <h2 className="title max-laptop:tab_title_bold max-tab:mobile_Title_Semibold mb-[27px] text-center tab:mb-[40px] desktop:mb-[54px]">
        {heading}
      </h2>
      <div className="flex flex-col items-stretch justify-center gap-[40px] desktop:flex-row">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`flex flex-1 flex-col items-start justify-between rounded-lg border p-[40px] transition-shadow hover:shadow-lg ${idx === 0 ? 'border-darkest_blue' : 'border-orange'}`}
          >
            <h3 className="max-tab:mobile_TitleSmall_Regular max-laptop:tab_title_small_plus_regular title_small_plus_regular mb-[19px] tab:mb-[29px] desktop:mb-[38px]">
              {card.title}
            </h3>
            <p className="max-tab:mobile_Ingress ingress mb-[19px] tab:mb-[38px]">
              {card.description}
            </p>
            {card?.button?.text?.customText && (
              <Button
                variant="investor"
                link={card.button.link}
                text={card.button.text.customText}
                isExternal={true}
              />
            )}
          </div>
        ))}
      </div>
    </>
  )
}
