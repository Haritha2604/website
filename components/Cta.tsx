import { CtaPanelType, CtaVariant } from 'lib/types'

import BannerCta from './Cta/BannerCta'
import CareerCta from './Cta/CareerCta'
import GlobalCta from './Cta/GlobalCta'
import ProductCta from './Cta/ProductCta'

const Cta = (props: CtaPanelType) => {
  if (!props) return null
  if (props.options === 'local' || props.options === undefined) {
    if (props?.localCta?.variant === CtaVariant.productCta) {
      const { title, description, content, image } = props?.localCta?.productCta
      return <ProductCta title={title} description={description} content={content} image={image} />
    } else if (props?.localCta?.variant === CtaVariant.bannerCta) {
      const { description, image, button } = props?.localCta?.bannerCta
      return <BannerCta description={description} image={image} button={button} />
    } else if (props?.localCta?.variant === CtaVariant.careerCta) {
      const { image, title, description, button } = props?.localCta?.careerCta
      return <CareerCta image={image} title={title} description={description} button={button} />
    }
  } else if (props?.options === 'global') {
    const { title, description, formId, image, alt, locale } = props?.globalCta

    return (
      <GlobalCta
        title={title}
        description={description}
        formId={formId}
        image={image}
        alt={alt}
        locale={locale}
      />
    )
  } else if (props?.options === 'customGlobal') {
    const { title, description, formId, image, alt, locale } = props?.customGlobalCta || {}

    if (!title || !formId || !image) return null

    return (
      <GlobalCta
        title={title}
        description={description}
        formId={formId}
        image={image}
        alt={alt}
        locale={locale}
      />
    )
  }
}

export default Cta

export { BannerCta, CareerCta, ProductCta }
