const styles = {
  container:
    'w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] desktop:-mb-[10vw] -mb-[24vw] pt-[50px] tab:pt-[100px] pb-[50px] tab:pb-[160px] bg-background_light_blue w-full mt-[40px] tab:mt-[60px] desktop:mt-[160px]',
  subContainer:
    'max-w-[1511px] flex gap-[20px] tab:gap-[30px] desktop:gap-[80px] flex-col desktop:flex-row items-start tab:px-[50px] px-[20px] desktop:px-[100px] relative mx-auto',
  textContainer: 'desktop:w-[50%] w-[100%]',
  content: 'mt-[40px] mb-[36px]',
  imageContainer: 'desktop:w-[50%] w-[100%]',
  image: 'object-cover w-full h-[416px] desktop:rounded-[10px]',
  title: 'mobile_TitleSmall_Semibold tab:title_small_bold mb-[16px]',
  description: ' mb-[30px]',
}

// HubSpot form custom styles
const hubspotStyles = `
    #hubspotForm {
       
    }
    
    .hbspt-form {
        font-family: proxima_nova_regular, sans-serif;
        max-width: 100%;
    }
    
   
    
    .hs-form-field {
        margin-bottom: 1.5rem;
    }
    
    .hs-form-field label {
        display: block;
        margin-bottom: 8px;
        font-size: 14px;
        font-weight: 600;
    }

    input {
        width: 90%;
    }
    
    .hs-input {
        padding: 8px 0 !important;
        font-size: 18px;
        color: #57575680 ;
        background-color: transparent;
        border: none;
        border-bottom: 1px solid #575756;
        transition: all 0.2s;
        
    }
    .hs-input.hs-fieldtype-textarea {
        border: 1px solid #575756;
        width: 100%;
        min-height: 120px;
        padding: 10px;
    }
    
    .hs-input::placeholder {
        color: #57575680;
        font-size: 14px;
    }
    
    .hs-input:focus {
        outline: none;
        border-bottom-color: #575756;
    }
    
  
    
    .hs-button.primary {
        display: inline-flex;
        align-items: center;
        padding: 12px 24px;
        font-size: 16px;
        color: white;
        background-color: #FDD2B9;
        border: none;
        border-radius: 24px;
        cursor: pointer;
        transition: background-color 0.2s;
        width: auto;
        margin-top: 1.5rem;
    }
    
    .hs-button.primary:hover {
        background-color: #E9580C;
    }
    
 
    
    .hs-error-msg {
        color: #ff0000;
        font-size: 12px;
        margin-top: 4px;
    }
    
    .hs-form-required {
        color: #ff0000;
        margin-left: 4px;
    }
    
    .legal-consent-container {
        grid-column: span 2;
        font-size: 14px;
        color: #666;
        margin-top: 1rem;
    }
    
    .hs-form-field p {
        font-size: 14px;
        line-height: 1.5;
        color: #575756;
        margin: 0;
    }
    
    .inputs-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }
    
    .hs-form-checkbox-display {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-top: 8px;
    }
    
    .hs-form-checkbox-display input[type="checkbox"] {
        margin-top: 4px;
        width: 16px;
        height: 16px;
    }
    
    /* Make form single column on mobile */
    @media (max-width: 768px) {
        .hbspt-form form {
            grid-template-columns: 1fr;
        }
        
        .legal-consent-container {
            grid-column: span 1;
        }
    }

            /* Style for privacy policy link */
        .legal-consent-container a,
        .hs-form-booleancheckbox-display a {
            color: #004F9E;
            text-decoration: none;
        }
        
        .legal-consent-container a:hover,
        .hs-form-booleancheckbox-display a:hover {
            text-decoration: underline;
        }
`
import { GlobalCtaType } from 'lib/types'
import Image from 'next/image'
import { useEffect } from 'react'

declare global {
  interface Window {
    hbspt: any
  }
}

type Props = GlobalCtaType
const GlobalCta = (props: Props) => {
  const { title, description, formId, image, alt } = props

  useEffect(() => {
    const styleElement = document.createElement('style')
    styleElement.textContent = hubspotStyles
    document.head.appendChild(styleElement)

    const script = document.createElement('script')
    script.src = '//js-eu1.hsforms.net/forms/embed/v2.js'
    script.async = true
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: '25644022',
          formId,
          region: 'eu1',
          target: '#hubspotForm',
          css: '',
        })
      }
    }
    document.body.appendChild(script)

    return () => {
      styleElement.remove()
      script.remove()
    }
  }, [formId])

  return (
    <div className={styles.container}>
      <div id="productCta" className={styles.subContainer}>
        <div className={styles.imageContainer}>
          <Image
            className={styles.image}
            src={image}
            width={540}
            height={420}
            sizes="100vw"
            alt={alt || 'Global CTA'}
            loading="lazy"
            fetchPriority="low"
          />
        </div>
        <div className={styles.textContainer}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <div id="hubspotForm" />
        </div>
      </div>
    </div>
  )
}

export default GlobalCta
