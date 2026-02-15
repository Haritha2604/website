import Button from 'components/Button'
import Wysiwyg from 'components/Wysiwyg'
import { getSanityImageConfig } from 'lib/sanity.client'
import type { SustainabilityModuleType } from 'lib/types'
import Image from 'next/image'
import { useNextSanityImage } from 'next-sanity-image'

const styles = {
  groupContainer:
    'mt-[32px] desktop:mt-[110px] flex justify-between items-start gap-[44px] desktop:flex-row flex-col items-center',
  groupText: 'w-full desktop:w-[50%]',

  groupTitle: 'flex items-center gap-[26px] title_small_semibold',
  summary: 'mt-[22px]',
  imageWrapper: ' desktop:w-[50%] w-full',
  image: 'desktop:max-h-[380px]  h-auto w-[100%] object-cover rounded-[10px]',
}

interface SustainabilityItemProps {
  index: number
  item: SustainabilityModuleType
  id: string
}

const SustainabilityItem: React.FC<SustainabilityItemProps> = ({ index, item, id }) => {
  const imageProps = useNextSanityImage(getSanityImageConfig(), item.image.asset)
  const image = (
    <div className={styles.imageWrapper}>
      <Image
        className={styles.image}
        {...imageProps}
        width={0}
        height={0}
        sizes="100vw"
        alt={item.image.alt || 'sustainability image'}
      />
    </div>
  )

  return (
    <div
      key={item._key}
      className={`${styles.groupContainer} ${index % 2 === 1 ? 'flex-col-reverse' : ''}`}
      id={item.name}
    >
      {index % 2 === 1 ? image : null}
      <div className={styles.groupText}>
        <h5 className={styles.groupTitle} id={id}>
          {item.title}
        </h5>
        <div className={styles.summary}>
          <Wysiwyg content={item.productSummary as any} />
        </div>
        <div>
          <Button link={`${item.slug}`} text={item.title} />
        </div>
      </div>
      {index % 2 === 0 ? image : null}
    </div>
  )
}

export default SustainabilityItem
