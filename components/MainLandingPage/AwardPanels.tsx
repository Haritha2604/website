import Image from 'next/image'

interface AwardPanelData {
  title?: string
  awards?: {
    title: string
    description: string
    icon?: string
  }[]
}

const styles = {
  container: 'w-full',
  wrapper:
    'max-w-[1511px] mx-auto px-[20px] tab:px-[50px] desktop:px-[100px] border border-gray-300 rounded-[16px] py-[70px]',
  title: 'text-center text-[32px] desktop:text-[40px] font-bold mb-[60px]',
  awardGrid: 'grid grid-cols-1 tab:grid-cols-2 desktop:grid-cols-3 gap-[40px] desktop:gap-[60px]',
  awardCard: 'flex flex-col items-center text-center',
  awardIcon: 'w-[100px] h-[100px] mb-[32px]',
  awardTitle: 'title_small_bold mb-[12px]',
  awardDescription: 'main_text_big_regular',
}

export default function AwardPanels({ awardPanel }: { awardPanel?: AwardPanelData }) {
  if (!awardPanel || !awardPanel.awards || awardPanel.awards.length === 0) return null

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{awardPanel.title || 'Some of our awards'}</h2>
        <div className={styles.awardGrid}>
          {awardPanel.awards.map((award, index) => (
            <div key={index} className={styles.awardCard}>
              <div className={styles.awardIcon}>
                {award.icon ? (
                  <Image src={award.icon} alt="Award icon" width={100} height={100} />
                ) : (
                  <Image src="/images/award-icon.svg" alt="Award icon" width={100} height={100} />
                )}
              </div>
              <h3 className={styles.awardTitle}>{award.title}</h3>
              <p className={styles.awardDescription}>{award.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
