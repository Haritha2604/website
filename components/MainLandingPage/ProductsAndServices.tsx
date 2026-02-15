import classNames from 'classnames'
import { Button } from 'components'
import { ButtonType, CategoryType } from 'lib/types'
import Image from 'next/image'
import GetCategoryFromString from 'utils/getCategoryFromString'

interface ProductAndServicesProps {
  heading: string
  productCategories: CategoryType[]
  bottomText: string
  button: ButtonType
}

const styles = {
  title: 'text-center title mb-[40px]',
  productServicesContainer:
    'border-[1px] tab:w-[350px] w-[100%] large:min-w-[48%] p-[38px] rounded-[10px] flex flex-col',
  category: 'flex gap-[44px] flex-wrap justify-between',
  categorySvg: 'w-auto h-[94px]',
  groups: 'flex flex-col gap-[16px] mb-[32px]',
  bottomTextContainer: 'w-full flex flex-col items-center gap-[32px] mt-[52px] text-center',
  bottomText: 'main_text_big_semibold',
  buttonContainer: 'h-full flex flex-col justify-end',
  svgContainer: 'flex flex-col gap-[32px] justify-start items-start',
}

export default function ProductAndServices(props: ProductAndServicesProps) {
  return (
    <>
      <h2 className={styles.title}>{props.heading}</h2>
      <div className={styles.category}>
        {props.productCategories.map((category, _): React.JSX.Element => {
          return (
            <>
              {GetCategoryFromString(category.name) !== 'peoplehub' && (
                <ProductServicesContainer {...category} />
              )}
            </>
          )
        })}
      </div>
      <div className={styles.bottomTextContainer}>
        <p className={styles.bottomText}>{props.bottomText}</p>
        <Button
          variant="primary"
          link={props?.button?.link}
          text={props?.button?.text?.customText}
        />
      </div>
    </>
  )
}

const ProductServicesContainer = (prop: CategoryType) => {
  return (
    <div
      className={classNames({
        [styles.productServicesContainer]: true,
        ['border-dark_blue']: GetCategoryFromString(prop.name) === 'solution',
        ['border-orange']: GetCategoryFromString(prop.name) === 'service',
        ['border-sap_yellow']: GetCategoryFromString(prop.name) === 'sap',
      })}
    >
      <div className="flex gap-[52px]">
        <div className={styles.svgContainer}>
          <Image
            src={'/logo/' + prop.svgName + '.svg'}
            alt={prop.name}
            width={216}
            height={94}
            className={styles.categorySvg}
          />

          <div className={''}>
            <Button text={'Read about ' + prop.name} link={prop?.slug} />
          </div>
        </div>

        <div className={styles.groups}>
          {prop.productGroups?.map((group, _): React.JSX.Element => {
            return (
              <div key={group.name}>
                <h3 className="footer_title_big font-semibold">{group.name}</h3>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
