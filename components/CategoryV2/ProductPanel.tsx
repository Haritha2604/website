import { Button, Wysiwyg } from 'components'
import type { ProductGroupTypeV2 } from 'lib/types'
import Image from 'next/image'

const styles = {
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold text-center',
  description:
    'max-tab:mobile_text_regular max-desktop:tab_main_text_big_medium main_text_big_medium mt-[16px] text-center',
  groupContainer:
    'flex justify-between items-start gap-[24px]  desktop:gap-[40px] desktop:flex-row  items-center',
  groupText: 'w-full desktop:w-[50%]',
  groupImage: 'w-full desktop:w-[50%] desktop:h-[310px] desktop:min-h-[310px] h-auto',
  groupVideo: 'w-full desktop:w-[50%] desktop:h-[310px] desktop:min-h-[310px] h-auto',
  groupTitle: 'flex items-center gap-[26px] title_small_bold',
  summary: 'mt-[14px] desktop:mt-[22px]',
}

interface ProductPanelProps {
  slug: string
  productPanel: {
    title: string
    description: string
    productGroups: ProductGroupTypeV2[]
  }
}

const ProductPanel: React.FC<ProductPanelProps> = ({ productPanel, slug }) => {
  return (
    <div>
      <h2 className={styles.title}>{productPanel?.title}</h2>
      <p className={styles.description}>{productPanel?.description}</p>

      {productPanel?.productGroups?.map((item, index) => {
        if (!item) return null
        const hasVideo =
          item?.heroObject?.mediaType === 'video' ||
          (!!item?.heroObject?.video && !item?.heroObject?.image && !item?.heroObject?.mediaType)
        const media =
          hasVideo && item.heroObject?.video ? (
            <div className={styles.groupVideo}>
              <iframe
                className="h-[183px] w-full rounded-[10px] tab:min-h-[310px] desktop:min-h-[310px]"
                width="100%"
                height="310"
                src={(() => {
                  const url = item.heroObject?.video || ''
                  if (url.includes('youtube.com/watch?v=')) {
                    return url.replace('youtube.com/watch?v=', 'youtube.com/embed/')
                  }
                  if (url.includes('youtu.be/')) {
                    return url.replace('youtu.be/', 'youtube.com/embed/')
                  }
                  return url
                })()}
                title={item?.heroObject?.title || item?.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : item?.heroObject?.image ? (
            <div className={styles.groupImage}>
              <Image
                src={item?.heroObject?.image}
                width={635}
                height={310}
                alt={item?.heroObject?.alt || 'Product Image'}
                className="h-auto w-full rounded-[10px] object-cover desktop:h-[310px]"
              />
            </div>
          ) : null

        return (
          <div
            id={item?.slug}
            key={item?._id || index}
            className="scroll-mt-[100px] pt-[24px] desktop:pt-[80px]"
          >
            <div
              className={`${styles.groupContainer} ${
                index % 2 === 1 ? 'flex-col' : 'flex-col-reverse'
              }`}
            >
              {index % 2 === 1 ? media : null}
              <div className={styles.groupText}>
                <h3 className="mobile_TitleSmall_Semibold tab:title_small_bold">{item.name}</h3>

                <div className={styles.summary}>
                  <Wysiwyg content={item.groupSummary as any} />
                </div>

                {item.groupSummary && (
                  <div>
                    <Button link={`/${slug}/${item.slug}`} text={item.name} />
                  </div>
                )}
              </div>
              {index % 2 === 0 ? media : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductPanel
