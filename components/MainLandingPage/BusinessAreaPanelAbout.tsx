import Wysiwyg from 'components/Wysiwyg'
import { BusinessAreasPanelTypes } from 'lib/types'
import Image from 'next/image'

import Button from '../Button'

const styles = {
  section: 'bg-background_light_blue w-screen relative left-1/2 -translate-x-1/2',
  container: 'max-w-[1312px] mx-auto py-[40px] desktop:py-[100px] px-[20px] desktop:px-0',
  heading: 'title max-desktop:mobile_Title_Semibold mb-4 desktop:mb-[80px] text-center mx-auto',
  columns: 'flex flex-col desktop:flex-row justify-center gap-[40px] desktop:gap-0',
  box: 'flex-1 px-[20px] desktop:px-[100px] py-[20px] flex flex-col justify-between',
  boxHeading: 'title_small_plus_regular mb-5 max-desktop:mobile_TitleSmall_Regular text-left',
  imageWrapper: 'flex items-center justify-start gap-2 mb-[28px] desktop:mb-[28px]',
  checkbox: 'flex max-tab:justify-center',
}

export default function BusinessAreasPanelAbout({
  heading,
  leftBox,
  rightBox,
}: BusinessAreasPanelTypes) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{heading}</h2>

        <div className={styles.columns}>
          <div className={styles.box}>
            <h3 className={styles.boxHeading}>{leftBox.heading}</h3>
            <Wysiwyg content={leftBox.content as any} />

            <div className={styles.imageWrapper}>
              <Image
                src={leftBox.image}
                alt="Managed Services"
                width={250}
                height={50}
                className="h-auto w-[200px] desktop:w-[250px]"
              />
            </div>
            {leftBox?.button?.text?.customText && (
              <Button
                variant="investor"
                link={leftBox.button.link}
                text={leftBox.button.text.customText}
                isExternal={true}
              />
            )}
          </div>
          {/* Right Box */}
          <div className={styles.box}>
            <h3 className={styles.boxHeading}>{rightBox.heading}</h3>
            <Wysiwyg content={rightBox.content as any} />
            <div className={styles.imageWrapper}>
              <Image src={rightBox.image} alt="Consulting" width={163} height={50} />
            </div>
            {rightBox?.button?.text?.customText && (
              <Button
                variant="investor"
                link={rightBox.button.link}
                text={rightBox.button.text.customText}
                isExternal={true}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
