import Image from 'next/image'
const styles = {
  link: 'text-dark_blue title_smallest_regular flex items-center gap-[8px] mb-[30px]',
  childrenContainer: 'mx-auto mb-[60px] desktop:mb-[120px] children-container',
  reverseIcon: 'transform rotate-180',
}
export default function Container({
  children,
  navigationTitle,
  link,
  showBottomArrow = true,
}: {
  children: React.ReactNode
  navigationTitle?: string
  link?: string
  removeMargin?: boolean
  showBottomArrow?: boolean
}) {
  return (
    <>
      {navigationTitle && link && (
        <a href={link} className={styles.link}>
          <Image
            src="/icons/arrow_right.svg"
            width={20}
            height={20}
            alt=""
            className={styles.reverseIcon}
          />
          {navigationTitle}
        </a>
      )}
      <div className={styles.childrenContainer}>{children}</div>
      {navigationTitle && link && showBottomArrow && (
        <div className="min-h-[100px]">
          <a
            href={link}
            className={'title_smallest_regular flex items-center gap-[8px] text-dark_blue'}
          >
            <Image
              src="/icons/arrow_right.svg"
              width={20}
              height={20}
              alt=""
              className={styles.reverseIcon}
            />
            {navigationTitle}
          </a>
        </div>
      )}
    </>
  )
}
