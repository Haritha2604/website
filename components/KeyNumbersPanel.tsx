import type { KeyNumberItem, KeyNumbersPanelType } from 'lib/types'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

const keyStyles = {
  container: 'max-w-[1312px] mx-auto',
  heading:
    'max-tab:mobile_Title_Semibold max-laptop:tab_title_bold title text-center mb-10 tab:mb-[60px] desktop:mb-[100px]',
  grid: 'flex gap-8 justify-center flex-col laptop:flex-row',
  box: 'flex flex-col items-center justify-center',
  circle:
    'w-[260px] h-[260px] rounded-full border border-additional_blue flex flex-col items-center justify-center transition-colors duration-[2500ms] ease-in',
  valueWrap: 'flex flex-col items-center h-full pt-[70px]',
  value: 'text-[70px] font-semibold text-center leading-[1]',
  labelWrap: 'h-[50px] mt-[12px]',
  label: 'main_text_big_regular text-center max-w-[200px]',
}

function KeyNumber({ value, label }: KeyNumberItem) {
  const { ref, inView } = useInView({ threshold: 0.3 })

  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))
  const suffix = value.replace(/[0-9.]/g, '')
  const bgClass = inView ? 'bg-[#B8EBFF]' : 'bg-white'

  return (
    <div ref={ref} className={keyStyles.box}>
      <div className={`${keyStyles.circle} ${bgClass}`}>
        <div className={keyStyles.valueWrap}>
          <div className={keyStyles.value}>
            {inView ? (
              <>
                <CountUp
                  end={numericValue}
                  duration={4.5}
                  separator=","
                  decimal="."
                  decimals={value.includes('.') ? 1 : 0}
                  key={inView ? 1 : 0}
                />
                {suffix}
              </>
            ) : (
              '0'
            )}
          </div>
          <div className={keyStyles.labelWrap}>
            <p className={keyStyles.label}>{label}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function KeyNumbersPanel({
  keyNumbersPanel,
}: {
  keyNumbersPanel?: KeyNumbersPanelType
}) {
  if (!keyNumbersPanel || !keyNumbersPanel.numbers || keyNumbersPanel.numbers.length === 0)
    return null

  const { heading, numbers } = keyNumbersPanel

  return (
    <div className={keyStyles.container}>
      {heading && <h2 className={keyStyles.heading}>{heading}</h2>}
      <div className={keyStyles.grid}>
        {numbers.map((item, idx) => (
          <KeyNumber key={idx} {...item} />
        ))}
      </div>
    </div>
  )
}
