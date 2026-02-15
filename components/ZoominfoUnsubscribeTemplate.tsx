import { Wysiwyg } from 'components'
import { Container, Layout } from 'components'
import type { Navigation_V2, zoomInfoUnSubscribeType } from 'lib/types'
import Image from 'next/image'
import { useEffect } from 'react'
interface zoomInfoUnSubscribeProps {
  preview?: boolean
  loading?: boolean
  navigation: Navigation_V2
  content: zoomInfoUnSubscribeType
}

const TextColorThankyou = 'text-[#575756]'

const styles = {
  formContainer: 'mb-[52px] mt-[40px]',
  container: 'w-full desktop:w-[50%]',
  title: `max-tab:mobile_Title_Semibold max-desktop:tab_title_bold title mb-8 ${TextColorThankyou}`,
  subtitle: `mobile_Ingress laptop:ingress mb-8 ${TextColorThankyou}`,
  referenceId: `max-tab:mobile_Text_Semibold max-desktop:tab_text_semibold text-sm text-gray-600 mb-8 ${TextColorThankyou}`,
  contentContainer: `mobile_Ingress laptop:ingress ${TextColorThankyou}`,
}

export default function ZoominfoUnsubscribeTemplate(props: zoomInfoUnSubscribeProps) {
  const { preview, navigation, loading, content } = props
  const { title, formId, description, image, alt } = content || {}

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const styleElement = document.createElement('style')
      styleElement.textContent = `
                    .hbspt-form {
                        font-family: proxima_nova_regular, sans-serif;
                        max-width: 100%;
                    }
                    
                    .hs-form-field {
                        margin-bottom: 16px;
                    }
                    
                  
                    .form-columns-2 .hs-form-field:first-child {
                        padding-right: 8px;
                    }
                     .form-columns-2 .hs-form-field:not(:first-child) {
                        padding-left: 8px;
                    }
                    
                    .hs-form-field label {
                        display: block;
                        font-size: 14px;
                        font-weight: 600;
                    }
                    
                    .hs-input:not([type="checkbox"]) {
                        width: 100%;
                        padding: 0px 0px  !important ;
                        font-size: 14px;
                        color: #57575680;
                        border-bottom: 1px solid #575756;
                        transition: all 0.2s;
                        height: 40px;
                        box-sizing: border-box;
                    }
    
                    .hs-input:not([type="checkbox"]) {
                        color: #57575680; 
                    }
    
                    .hs-input:not([type="checkbox"]):focus,
                    .hs-input:not([type="checkbox"]):not(:placeholder-shown) {
                        color: #000; 
                    }
    
                    select.hs-input:invalid {
                        color: #575756 !important;
                    }
                    select.hs-input:not(:invalid) {
                         color: #000 !important;
                    }
                        
               .hs-input.hs-fieldtype-textarea {
                        height: 80px;
                        resize: none;
                        border: 1px solid #575756;
                        padding: 10px 5px !important;
                        margin-top: 10px !important;
                    }
    
                   
                    
                    .hs-input::placeholder {
                        color: #57575680;
                        font-size: 14px;
                    }
                    
                  
                    
                    .hs-input[type="checkbox"] {
                        padding: 8px;
                        width: 21px;
                        height: 21px;
                        font-size: 14px;
                        color: #57575680;
                        background-color: transparent;
                        border: 1px solid #575756;
                        transition: all 0.2s;
                        width: auto;
                        margin-right: 8px;
                    }
                    
                    .hs-input:focus {
                        outline: none;
                        border-bottom: 1px solid #575756;
                    }
                    
                    select.hs-input {
                        width: 100%;
                        -webkit-appearance: none;
                        -moz-appearance: none;
                        appearance: none;
                        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23575756' d='M6 8.825L1.175 4 2.05 3.125 6 7.075 9.95 3.125 10.825 4z'/%3E%3C/svg%3E");
                        background-repeat: no-repeat;
                        background-position: right 12px center;
                        padding-right: 30px;
                    }
                    
                    .hs-button.primary {
                        display: inline-flex;
                        align-items: center;
                        padding: 8px 24px;
                        font-size: 16px;
                        color: white;
                        background-color: #FDD2B9;
                        border: none;
                        border-radius: 9999px;
                        cursor: pointer;
                        transition: background-color 0.2s;
                        width: auto;
                        margin-top: 1rem;
                    }
                    
                    .hs-button.primary:hover {
                        background-color: #E9580C;
                    }
                    
                    .hs-error-msg {
                        color: #ef4444;
                        font-size: 12px;
                        margin-top: 4px;
                    }
                    
                    .hs-form-required {
                        color: #E9580C;
                        margin-left: 4px;
                    }
                    
                    .legal-consent-container {
                        font-size: 14px;
                        margin-top: 1rem;
                    }
                    
                    .inputs-list {
                        list-style: none;
                        padding: 0;
                        margin: 0;
                    }
                    
                    .hs-form-checkbox-display input[type="checkbox"] {
                        margin-top: 4px;
                        width: 16px;
                        height: 16px;
                        order: -1;
                        flex: 0 0 auto;
                    }
                    
                    .hs-form-field p {
                        font-size: 14px;
                        line-height: 1.5;
                        color: #575756;
                        margin: 0;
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
    
                    .submitted-message {
                        font-style: italic;
                        font-weight: 700;
                    }
                `
      document.head.appendChild(styleElement)

      const script = document.createElement('script')
      script.src = '//js-eu1.hsforms.net/forms/embed/v2.js'
      script.async = true
      script.onload = () => {
        if (window.hbspt) {
          window.hbspt.forms.create({
            portalId: '25644022',
            formId: formId,
            region: 'eu1',
            target: '#hubspotForm',
            css: '',
            onFormReady: (form: any) => {
              // Form ready
            },
            onFormSubmit: (form: any) => {
              // Form submitted
            },
          })
        }
      }

      document.body.appendChild(script)

      return () => {
        if (styleElement && document.head.contains(styleElement)) {
          document.head.removeChild(styleElement)
        }

        if (script && document.body.contains(script)) {
          document.body.removeChild(script)
        }
      }
    }
  }, [formId])
  return (
    <>
      <Layout preview={preview} loading={loading} navigation={navigation}>
        <Container>
          {preview && !content ? (
            <h5>Loading…</h5>
          ) : (
            <div className="flex flex-col-reverse gap-[25px] desktop:flex-row desktop:gap-[40px]">
              <div className={styles.container}>
                <h1 className={styles.title}>{title}</h1>
                <Wysiwyg content={description as any} />
                <div className={styles.formContainer}>
                  <div id="hubspotForm"></div>
                </div>
              </div>
              <Image
                src={image || ''}
                width={0}
                height={0}
                sizes="100vw"
                className="h-auto w-full rounded-[10px] desktop:h-[416px] desktop:w-1/2"
                alt={alt || 'Thank You Image'}
              />
            </div>
          )}
        </Container>
      </Layout>
    </>
  )
}
