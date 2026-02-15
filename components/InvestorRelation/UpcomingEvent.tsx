import type { File } from 'lib/types'

const styles = {
  eventFlex: 'flex items-center mb-[25px]',
  date: 'bg-white rounded px-[14px] py-[6px] mr-[40px]',
  dateTitle: 'title_tiny_regular text-dark_blue',
  dateLinks: 'max-mobile:mobile_main_textLarge_semibold main_text_big_semibold ',
}

const UpcomingEvent = ({ item }: { item: File }) => {
  return (
    <>
      <div className={styles.date}>
        <p className={styles.dateTitle}>{item.date}</p>
      </div>
      <p className={styles.dateLinks}>{item.name}</p>
    </>
  )
}

export default UpcomingEvent
