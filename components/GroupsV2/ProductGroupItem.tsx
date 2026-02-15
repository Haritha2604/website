import { Button, Wysiwyg } from 'components'
import type { ProductTypeV2 } from 'lib/types'
import Image from 'next/image'
import usePageType from '@/hooks/usePageType'

const styles = {
  title:
    'max-tab:mobile_TitleMedium_Semibold max-desktop:tab_title_medium_bold title_medium_bold text-center',
  description:
    'max-tab:mobile_text_regular max-desktop:tab_main_text_big_medium main_text_big_medium mt-[16px] text-center',
  groupContainer:
    'flex justify-between items-start gap-[24px] desktop:gap-[40px] desktop:flex-row  items-center',
  groupText: 'w-full desktop:w-[50%] ',
  groupImage: 'w-full desktop:w-[50%] desktop:h-[310px] desktop:min-h-[310px] h-auto ',
  groupTitle: 'flex items-center gap-[26px] title_small_bold',
  summary: 'mt-[22px]',
}

interface ProductGroupItemProps {
  productPanel: {
    title: string
    description: string
    products: ProductTypeV2[]
  }
  categorySlug: string
  groupSlug: string
}

const ProductGroupItem: React.FC<ProductGroupItemProps> = ({
  productPanel,
  categorySlug,
  groupSlug,
}) => {
  const { isManagedServices, isConsulting } = usePageType()

  const basePath = isManagedServices ? 'managed-services' : isConsulting ? 'consulting' : ''

  if (!productPanel) return null
  return (
    <div>
      <h2 className={styles.title}>{productPanel?.title}</h2>
      <p className={styles.description}>{productPanel?.description}</p>
      {productPanel.products.map((item, index) => {
        const id = item.slug
        const image = item?.heroObject?.image ? (
          <div className={styles.groupImage}>
            <Image
              src={item?.heroObject.image}
              width={635}
              height={310}
              alt={item?.heroObject.alt || 'Product Image'}
              className="h-auto w-full rounded-[10px] object-cover desktop:h-[310px] desktop:w-[635px]"
            />
          </div>
        ) : null
        return (
          <div id={id} key={index} className="pt-[40px]">
            <div
              className={`${styles.groupContainer} ${
                index % 2 === 1 ? 'flex-col' : 'flex-col-reverse'
              }`}
            >
              {index % 2 === 1 ? image : null}
              <div className={styles.groupText}>
                <h5 className={styles.groupTitle}>
                  {/* <Image
                                        src={`/logoProducts/${item?.svgName?.toLowerCase()}.svg`}
                                        width={61}
                                        height={57}
                                        alt={item.name}
                                    />*/}
                  {item.name}
                </h5>
                <div className={styles.summary}>
                  <Wysiwyg content={item.productSummary as any} />
                </div>
                {item.productInformation && (
                  <div>
                    <Button
                      link={`/${basePath}/${categorySlug}/${groupSlug}/${item.slug}`}
                      text={item.name}
                    />
                  </div>
                )}
              </div>
              {index % 2 === 0 ? image : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ProductGroupItem
