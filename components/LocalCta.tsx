import { ButtonType } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

import Button from './Button'
type LocalCtaProps = {
  cta: {
    image: string
    title: string
    description: string
    content: string
    button: ButtonType
  }
}
const styles = {
  container: 'flex mt-[132px]',
  textContainer: 'bg-background_light_blue px-[66px] py-[46px] w-[50%]',
  title: 'main_text_title_small_semibold text-dark_blue',
  description: 'title_small_semibold mt-[21px]',
  content: 'mt-[40px] mb-[36px]',
  image: 'w-[50%] object-cover',
}

const LocalCta: React.FC<LocalCtaProps> = ({ cta }) => {
  const { t } = useI18n()
  if (!cta) {
    return null
  }
  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <h5 className={styles.title}>{cta.title}</h5>
        <p className={styles.description}>{cta.description}</p>
        <p className={styles.content}>{cta.content}</p>
        <Button text={t('get_in_touch')} variant="primary" />
      </div>
      <Image className={styles.image} src={cta.image} width={526} height={400} alt="cta" />
    </div>
  )
}

export default LocalCta
