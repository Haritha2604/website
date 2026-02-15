import type { BottomText } from 'lib/types'
import { useI18n } from '@/utils/i18n'

const styles = {
  container: 'text-center w-full block',
  link: ' body_2_semibold laptop:title_medium_bold text-dark_blue max-tab:mobile_TitleSmall_Semibold',
  orText:
    'mx-4 title_medium_regular max-laptop:tab_title_medium_regular  max-tab:mobile_TitleMedium_Regular',
}

export default function KnowMoreText(props: BottomText) {
  const topText = props?.topText || ''
  const text = props?.bottomText?.text || ''
  const linkPage1 = props?.bottomText?.linkPage1
  const slugPage1 = props?.bottomText?.slugPage1
  const linkPage2 = props?.bottomText?.linkPage2
  const slugPage2 = props?.bottomText?.slugPage2
  const { t } = useI18n()
  return (
    <div className={styles.container}>
      <h1 className="max-tab:mobile_Title_Semibold max-laptop:tab_title_bold title whitespace-pre-line">
        {topText}
      </h1>
      <h2 className="title_medium_regular max-laptop:tab_title_medium_regular max-tab:mobile_TitleMedium_Regular mt-[12px] inline-block">
        {text}
      </h2>
      <div className="mt-2 max-tab:flex max-tab:flex-col max-tab:gap-2">
        {linkPage1 && slugPage1 && (
          <a className={styles.link} href={slugPage1}>
            {linkPage1}
          </a>
        )}
        {linkPage1 && slugPage1 && linkPage2 && slugPage2 && (
          <span className={styles.orText}>{t('or')}</span>
        )}
        {linkPage2 && slugPage2 && (
          <a className={styles.link} href={slugPage2}>
            {linkPage2}
          </a>
        )}
      </div>
    </div>
  )
}
