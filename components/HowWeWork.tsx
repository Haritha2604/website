import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

interface HowWeWorkProps {
  data: {
    title: string
    description: string
    image: string
    alt: string
    bulletPoints: string[]
  }
}

const styles = {
  title:
    'text-center mobile_TitleMedium_Semibold desktop:title_medium_bold mb-[12px] desktop:mb-[24px]',
  description:
    'main_text_medium_regular desktop:main_text_big_semibold text-center mb-[24px] desktop:mb-[60px] max-w-[921px] mx-auto',
  container: 'flex gap-[16px] desktop:gap-[40px] items-start flex-col desktop:flex-row',
  imageContainer: 'w-full desktop:w-1/2 h-auto desktop:h-[343px]',
  image: 'w-full tab:h-[343px] h-[183px] object-cover rounded-[10px]',
  bulletPointsContainer: 'w-full desktop:w-1/2 flex gap-[40px] items-start',
  bulletPointSection: 'relative flex flex-col items-center',
  bulletIconsContainer: 'flex w-[16px] flex-col items-center',
  bulletIcon: 'w-[16px] h-[16px]',
  lineBetweenIcons: 'w-[2px] bg-[orange] transition-all duration-300',
  textContent: 'flex flex-col gap-[28px] items-start',
  text: 'flex max-w-[580px] justify-start items-start text-left',
}

const HowWeWork: React.FC<HowWeWorkProps> = ({ data }) => {
  const textRefs = useRef<(HTMLParagraphElement | null)[]>([])
  const [lineHeights, setLineHeights] = useState<number[]>([])

  const updateLineHeights = useCallback(() => {
    const newHeights = textRefs.current.map((el, index) => {
      if (el && index !== data?.bulletPoints?.length - 1) {
        return el.clientHeight + 12
      }
      return 0
    })
    setLineHeights(newHeights)
  }, [data?.bulletPoints])

  useEffect(() => {
    updateLineHeights()
    window.addEventListener('resize', updateLineHeights)

    return () => {
      window.removeEventListener('resize', updateLineHeights)
    }
  }, [updateLineHeights])

  return (
    <>
      <h2 className={styles.title}>{data.title}</h2>
      <p className={styles.description}>{data.description}</p>

      <div className={styles.container}>
        {/* Image Section */}
        <div className={styles.imageContainer}>
          <Image
            src={data.image}
            width={0}
            height={0}
            sizes="100vw"
            className={styles.image}
            alt={data.alt || 'How We Work Image'}
          />
        </div>

        {/* Bullet Points Section */}
        <div className={styles.bulletPointsContainer}>
          <div className={styles.bulletIconsContainer}>
            {data.bulletPoints.map((_, index) => (
              <div key={index} className={styles.bulletPointSection}>
                <div
                  className={styles.bulletIcon}
                  style={{
                    backgroundImage: `url('/icons/bullet-check.svg')`,
                  }}
                />
                {/* Line between icons, adjusted dynamically */}
                {index !== data.bulletPoints.length - 1 && (
                  <div
                    className={styles.lineBetweenIcons}
                    style={{
                      height: `${lineHeights[index]}px`,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className={styles.textContent}>
            {data.bulletPoints.map((text, index) => (
              <p
                key={index}
                className={styles.text}
                ref={(el) => {
                  textRefs.current[index] = el
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default HowWeWork
