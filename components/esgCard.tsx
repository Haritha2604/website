import type { EsgCard } from 'lib/types'
import Image from 'next/image'

import Button from './Button'

const styles = {
  container: 'p-[66px] text-white w-full h-full',
  contentContainer:
    'bg-dark_blue w-full h-full large:px-[62px] large:py-[50px] p-[30px] rounded-[10px] h-auto min-h-[300px] max-h-[300px] desktop:max-h-[340px] ',
  contentHeading: 'text-white main_text_big_semibold large:title_medium_bold mb-[30px]',
  contentDescription: 'main_text_medium_regular large:main_text_big_regular text-white',
  buttonContainer: 'mt-[32px]',
  button: 'bg-white text-dark_blue px-[24px] h-[44px] rounded-full mt-[32px]',
  contentWithLinksContainer:
    'bg-light_blue w-full h-full large:px-[62px] large:py-[50px] p-[30px] rounded-[10px] flex flex-col justify-center gap-[30px] h-auto min-h-[300px] max-h-[300px] desktop:max-h-[340px]',
  contentWithLinksHeading: 'text-white main_text_big_semibold large:title_medium_bold ',
  linksContainer: 'grid grid-cols-1 desktop:grid-cols-2  gap-[24px] ',
  link: 'flex items-center gap-[10px] text-white main_text_title_small_semibold large:main_text_big_semibold',
}

const Content = ({ content }: Pick<EsgCard, 'content'>) => {
  return (
    <div className={styles.contentContainer}>
      <h2 className={styles.contentHeading}> {content?.heading} </h2>
      <p className={styles.contentDescription}>{content?.description}</p>
      {content?.button?.text?.customText && (
        <Button
          variant="investor"
          link={content.button.link}
          text={content.button.text.customText}
          isExternal={true}
        />
      )}
    </div>
  )
}

const ContentWithLinks = ({ contentWithLinks }: Pick<EsgCard, 'contentWithLinks'>) => {
  return (
    <div className={styles.contentWithLinksContainer}>
      <h2 className={styles.contentWithLinksHeading}> {contentWithLinks?.heading} </h2>
      <div className={styles.linksContainer}>
        {contentWithLinks?.links.map((link, index) => (
          <a className={styles.link} href={link.url} key={index}>
            <Image src="/icons/arrow_right.svg" width={30} height={20} alt="" />
            {link.title}
          </a>
        ))}
      </div>
    </div>
  )
}
const ImageCard = (props: Pick<EsgCard, 'image'>) => {
  if (!props.image) return <div></div>
  return (
    <div className="">
      <Image
        src={props.image.url}
        className="h-auto max-h-[300px] min-h-[300px] w-[700px] object-cover desktop:max-h-[340px]"
        width="0"
        height="0"
        sizes="100vw"
        alt=""
      />
    </div>
  )
}

export default function EsgCard(props: EsgCard) {
  const { options, content, image, contentWithLinks } = props
  switch (options) {
    case 'content':
      return <Content content={content} />
    case 'imageOnly':
      return <ImageCard image={props.image} />
    case 'contentWithLinks':
      return <ContentWithLinks contentWithLinks={contentWithLinks} />
    default:
      throw new Error('Unknown ESG Card type')
  }
}
