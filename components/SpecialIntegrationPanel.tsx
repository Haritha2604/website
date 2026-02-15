import { ButtonType } from 'lib/types'
import Image from 'next/image'
import React from 'react'

import Button from './Button'

type SpecialIntegrationPanelProps = {
  data: {
    title: string
    description: string
    icons: {
      image: string
      alt?: string
    }[]
    button: ButtonType
  }
}

// Define styles at the top
const styles = {
  panel: ' flex flex-col gap-[24px] desktop:gap-[42px] items-center   justify-center ',
  textContainer: 'flex flex-col gap-[18px] text-center',
  iconRow:
    'flex justify-start tab:gap-[30px] desktop:gap-[100px] mb-[20px] tab:mb-[30px] desktop:mb-[42px] overflow-x-auto max-w-full whitespace-nowrap tab:px-[15px] scrollbar-hide',
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_small_plus_regular title_small_plus_regular font-semibold',
}

const SpecialIntegrationPanel: React.FC<SpecialIntegrationPanelProps> = ({ data }) => {
  if (!data) return null
  return (
    <>
      <div className={styles.panel}>
        <div className={styles.textContainer}>
          {data.title && <h2 className={styles.title}>{data.title}</h2>}
          {data.description && <p>{data.description}</p>}
        </div>

        {data.icons && data.icons.length > 0 && (
          <div className={styles.iconRow}>
            {data.icons.map((icon, index) => {
              // Handle missing icon data
              if (!icon || !icon.image) {
                return null
              }

              return (
                <Image
                  className="min-w-[69px]"
                  key={index}
                  src={icon.image}
                  width={101}
                  height={41}
                  alt={icon.alt || 'Integration Icon'}
                  onError={(e) => {
                    console.warn(`Failed to load icon: ${icon.image}`)
                    e.currentTarget.style.display = 'none'
                  }}
                />
              )
            })}
          </div>
        )}

        {data.button && data.button.text && data.button.text.customText && (
          <Button text={data.button.text.customText} link={data.button.link || '#'} />
        )}
      </div>
    </>
  )
}

export default SpecialIntegrationPanel
