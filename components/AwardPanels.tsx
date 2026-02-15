import type { AwardPanelData } from 'lib/types'
import Image from 'next/image'

const awardStyles = {
  container: 'w-full',
  wrapper:
    'max-w-[1511px] mx-auto px-[20px] tab:px-[50px] desktop:px-[100px] border border-gray-300 rounded-[16px] py-[70px]',
  title: 'text-center text-[32px] desktop:text-[40px] font-bold mb-[60px]',
  grid: 'grid grid-cols-1 tab:grid-cols-2 desktop:grid-cols-3 gap-[40px] desktop:gap-[60px]',
  card: 'flex flex-col items-center text-center',
  icon: 'w-[100px] h-[100px] mb-[32px]',
  cardTitle: 'title_small_bold mb-[12px]',
  cardDesc: 'main_text_big_regular',
}

export default function AwardPanels({ awardPanel }: { awardPanel?: AwardPanelData }) {
  if (!awardPanel || !awardPanel.awards || awardPanel.awards.length === 0) return null

  return (
    <div className={awardStyles.container}>
      <div className={awardStyles.wrapper}>
        <h2 className={awardStyles.title}>{awardPanel.title || 'Some of our awards'}</h2>
        <div className={awardStyles.grid}>
          {awardPanel.awards.map((award, index) => (
            <div key={index} className={awardStyles.card}>
              <div className={awardStyles.icon}>
                <Image
                  src={award.icon || '/images/award-icon.svg'}
                  alt={award.title || 'Award icon'}
                  width={100}
                  height={100}
                />
              </div>
              <h3 className={awardStyles.cardTitle}>{award.title}</h3>
              <p className={awardStyles.cardDesc}>{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
