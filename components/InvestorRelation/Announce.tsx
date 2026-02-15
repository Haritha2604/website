import { format } from 'date-fns'
import { Release } from 'lib/CisionTypes'
import Link from 'next/link'
import buildUrl from 'utils/buildUrl'

const styles = {
  announcementFlex:
    'flex flex-col laptop:flex-row items-baseline gap-[24px] laptop:gap-[52px] mb-[25px] border-b-[1px] border-light_blue pb-[21px] laptop:pr-[60px] ',
  dateContainer: 'w-[157px] bg-additional_blue rounded px-[14px] py-[6px] flex-shrink-0',
  announcementLink:
    'max-tab:mobile_main_textLarge_semibold max-desktop:tab_main_text_big_semibold main_text_big_medium',
  dateTitle: 'title_tiny_regular text-dark_blue',
}

const Announce = ({ announcement }: { announcement: Release }) => {
  const newDate = new Date(announcement.PublishDate)
  const formattedDate = format(newDate, 'dd MM yyyy HH:mm')
  return (
    <div className={styles.announcementFlex}>
      <div className={styles.dateContainer}>
        <p className={styles.dateTitle}>{formattedDate}</p>
      </div>
      <Link
        className={styles.announcementLink}
        href={buildUrl({
          page: 'company-announcement',
          params: {
            title: announcement.Title,
            encryptedId: announcement.EncryptedId,
          },
        })}
        style={{ textAlign: 'left' }}
      >
        {announcement.Title}
      </Link>
    </div>
  )
}

export default Announce
