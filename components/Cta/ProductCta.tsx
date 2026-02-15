import { ProductCtaType } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from '../Button'

const styles = {
  container: 'flex mt-[132px] desktop:flex-row flex-col',
  textContainer: 'bg-background_light_blue px-[66px] py-[46px]  desktop:w-[50%] w-[100%]',
  title: 'main_text_title_small_semibold text-dark_blue',
  description: 'title_small_semibold mt-[21px] mb-[30px]',
  content: 'mt-[40px] mb-[36px]',
  image: 'object-cover desktop:w-[50%] w-[100%]',
}

const ProductCta = (props: ProductCtaType) => {
  const { title, description, content, image } = props
  const { t } = useI18n()
  return (
    <div id="productCta" className={styles.container}>
      <div className={styles.textContainer}>
        <h5 className={styles.title}>{title}</h5>
        <p className={styles.description}>{description}</p>
        <p className={styles.content}>{content}</p>
        <Button text={t('get_in_touch')} variant="primary" />
      </div>
      <Image className={styles.image} src={image} width={0} height={0} sizes="100vw" alt={title} />
    </div>
  )
}

export default ProductCta
