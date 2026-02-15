import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface KeyNumberProps {
  value: string
  label: string
}

interface KeyNumbersPanelProps {
  keyNumbersPanel?: {
    heading: string
    numbers: KeyNumberProps[]
  }
}

const styles = {
  container: 'max-w-[1312px] mx-auto',
  heading:
    'max-tab:mobile_Title_Semibold max-laptop:tab_title_bold title text-center mb-10 tab:mb-[60px] desktop:mb-[100px]',
  numbersGrid: 'flex gap-8 justify-center flex-col laptop:flex-row',
  numberBox: 'flex flex-col items-center justify-center',
  circle:
    'w-[260px] h-[260px] laptop:w-[150px] laptop:h-[150px] desktop:w-[260px] desktop:h-[260px] rounded-full border border-additional_blue flex flex-col items-center justify-center transition-colors duration-[2500ms] ease-in',
  valueContainer: 'flex flex-col items-center h-full pt-[70px] laptop:pt-[20px] desktop:pt-[70px]',
  value: 'text-[70px] laptop:text-[40px] desktop:text-[70px] font-semibold text-center leading-[1]',
  labelContainer: 'h-[50px]  mt-[12px]',
  label: 'main_text_big_regular text-center max-w-[200px]',
}

const KeyNumber = ({ value, label }: KeyNumberProps) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
  })

  const numericValue = parseFloat(value.replace(/[^0-9.]/g, ''))
  const suffix = value.replace(/[0-9.]/g, '')
  const bgClass = inView ? 'bg-[#B8EBFF]' : 'bg-white'

  return (
    <div ref={ref} className={styles.numberBox}>
      <div className={`${styles.circle} ${bgClass}`}>
        <div className={styles.valueContainer}>
          <div className={styles.value}>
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
          <div className={styles.labelContainer}>
            <p className={styles.label}>{label}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const KeyNumbersPanel = ({ keyNumbersPanel }: KeyNumbersPanelProps) => {
  if (!keyNumbersPanel) return null

  const { heading, numbers = [] } = keyNumbersPanel

  if (!numbers || numbers.length === 0) return null

  return (
    <div className={styles.container}>
      {heading && <h2 className={styles.heading}>{heading}</h2>}
      <div className={styles.numbersGrid}>
        {numbers.map((number, index) => (
          <KeyNumber key={index} {...number} />
        ))}
      </div>
    </div>
  )
}

export default KeyNumbersPanel
