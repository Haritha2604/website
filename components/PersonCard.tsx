import type { Person } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'

interface PersonCardProps extends Person {
  teamType?: 'board-of-directors' | 'management-team'
}

const styles = {
  container:
    'flex flex-col desktop:items-start items-center cursor-pointer hover:opacity-80 transition-opacity',
  imageContainer: '',
  name: 'max-mobile:mobile_TitleSmall_Semibold title_small_semibold mt-[20px] desktop:text-left text-center w-full',
  position:
    '  max-mobile:tab_main_text_medium_regular main_text_medium_regular desktop:text-left text-center mb-[16px]',
  phone:
    'text-dark_blue max-mobile:tab_main_text_medium_regular main_text_medium_regular desktop:text-left text-center',
  email:
    'text-dark_blue max-mobile:tab_main_text_medium_regular main_text_medium_regular desktop:text-left text-center mb-[16px]',
  download_container:
    'flex desktop:justify-start justify-center items-center gap-[10px] cursor-pointer',
  image: 'w-[371px] h-[371px] object-cover rounded-[10px]',
  cardWrapper: 'flex flex-col',
}

export default function PersonCard(props: PersonCardProps) {
  const {
    firstName,
    middleName,
    lastName,
    position,
    phone,
    pictureUrl,
    picture,
    slug,
    teamType = 'board-of-directors', // Default to board-of-directors
  } = props
  const downloadImage = async () => {
    try {
      const response = await fetch(pictureUrl)
      if (!response.ok) {
        throw new Error('Failed to download image')
      }
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${firstName}_${lastName}_press_photo.jpg`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
    }
  }

  const personSlug = slug?.current

  return (
    <div className={styles.cardWrapper}>
      <Link
        href={personSlug ? `/about/investors/corporate-governance/${teamType}/${personSlug}` : '#'}
      >
        <div className={styles.container}>
          <div className={styles.imageContainer}>
            <Image
              className={styles.image}
              src={pictureUrl}
              width={290}
              height={370}
              alt={`${picture.alt} press photo` || 'Press photo'}
            />
          </div>

          <h3 className={styles.name}>
            {firstName} {middleName} {lastName}
          </h3>

          <h4 className={styles.position}>{position}</h4>
        </div>
      </Link>

      {/* Contact links outside the main Link to avoid nesting anchor tags */}
      <a href={`tel:${props.phone}`} className={styles.phone}>
        {phone}
      </a>
      <a href={`mailto:${props.email}`} className={styles.email}>
        Send e-mail
      </a>
      <div className={styles.download_container} onClick={downloadImage}>
        Download press photo
        <Image src="/icons/download.svg" width={32} height={32} alt="Download press photo" />
      </div>
    </div>
  )
}
