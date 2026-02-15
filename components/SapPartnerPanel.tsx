import Image from 'next/image'

const styles = {
  cardContainer:
    'mt-[40px] mb-[24px] desktop:mb-[40px] flex flex-col desktop:flex-row w-full gap-[12px]  desktop:gap-[40px] items-center  justify-center',
  imageContainer: 'w-full desktop:w-[30%]',
  Image: 'w-full max-h-[270px] object-cover rounded-[10px]',
  contentContainer: 'desktop:w-[70%] w-full',
  cardTitle: 'mobile_TitleMedium_Semibold desktop:title_small_semibold mb-[15px]',
  description: 'mobile_text_regular desktop:main_text_big_regular',
}

// Define the expected props structure
interface SapPartner {
  title: string
  description: string
  image: string
  alt: string
}

interface SapPartnerPanelProps {
  partners: SapPartner[]
}

export default function SapPartnerPanel({ partners }: SapPartnerPanelProps) {
  return (
    <>
      {partners.map((partner, index) => (
        <div key={index} className={styles.cardContainer}>
          <div className={styles.imageContainer}>
            <Image
              src={partner.image}
              className={styles.Image}
              width={0}
              height={0}
              sizes="100vw"
              alt={partner.alt || 'SAP Partner Panel Image'}
            />
          </div>
          <div className={styles.contentContainer}>
            <h2 className={styles.cardTitle}>{partner.title}</h2>
            <p className="">{partner.description}</p>
          </div>
        </div>
      ))}
    </>
  )
}
