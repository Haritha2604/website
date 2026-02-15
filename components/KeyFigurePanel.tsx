import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/** Styles Object */
const styles = {
  container: 'absolute left-0 w-full bg-background_light_blue ',

  contentWrapper: 'flex justify-between items-center flex-col desktop:flex-row gap-[60px]',
  textContainer: 'w-full desktop:w-[70%] flex flex-col gap-[50px]',
  text: 'flex flex-col gap-[12px] max-desktop:text-center',
  title: 'mobile_TitleMedium_Semibold desktop:title_medium_bold',
  keyFigureContainer: 'flex gap-[24px] desktop:gap-[40px] flex-wrap max-desktop:justify-center',
  keyFigureItem: 'w-[40%] desktop:w-[28%] flex flex-col gap-[6px] items-center',
  keyFigureValue: 'mobile_Title_Semibold  desktop:title',
  keyFigureLabel: 'text-center',
  graphBox: 'hidden desktop:block w-[30%] h-[342px] relative',
  graphBar: 'w-[29%] rounded-[10px] absolute bottom-0',
}

interface KeyFigurePanelProps {
  title: string
  subtitle: string
  graphData: string[]
  keyFigures: {
    value: string
    label: string
  }[]
}

const KeyFigurePanel: React.FC<KeyFigurePanelProps> = ({
  title,
  subtitle,
  graphData,
  keyFigures,
}) => {
  const panelRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(panelRef)

  return (
    <div ref={panelRef}>
      <div className={styles.contentWrapper}>
        <div className={styles.textContainer}>
          <div className={styles.text}>
            <span className={styles.title}>{title}</span>
            <p>{subtitle}</p>
          </div>

          <div className={styles.keyFigureContainer}>
            {keyFigures?.map((item, index) => (
              <div key={index} className={styles.keyFigureItem}>
                <span className={styles.keyFigureValue}>{item.value}</span>
                <p className={styles.keyFigureLabel}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Graph Box */}
        <div className={styles.graphBox}>
          {graphData?.map((height, index) => {
            const colors = ['#b8ebff', '#18b2e8', '#004f9e']

            return (
              <motion.div
                key={index}
                className={styles.graphBar}
                style={{
                  left: `${index * 35}%`,
                  backgroundColor: colors[index] || '#004f9e',
                }}
                animate={{ height: isInView ? height : '0%' }}
                transition={{ duration: 2, delay: index * 0.2 }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default KeyFigurePanel
