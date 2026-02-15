import Image from 'next/image'
import { useEffect, useState } from 'react'

declare global {
  interface Window {
    hbspt: any
    _oktrk?: (...args: any[]) => void
  }
}

interface HubSpotFormProps {
  className?: string
  title?: string
  description?: string
  image?: any // Sanity image object
  alt?: string
  formId?: string
  targetId?: string
  onSubmitted?: () => void
  twoColumn?: boolean
}

// HubSpot form custom styles for the signup form
const hubspotStyles = `
  .hbspt-form {
    font-family: proxima_nova_regular, sans-serif;
    max-width: 100%;
  }
  
  .hs-form-field {
    margin-bottom: 16px;
  }
  
  .hs-form-field label {
    display: block;
    font-size: 14px;
    font-weight: normal;
  }

  select.hs-input:invalid {
  color: #575756 !important;
}
select.hs-input:not(:invalid) {
  color: #000 !important;
}
  
  .hs-input:not([type="checkbox"]) {
    width: 100%;
    padding: 8px 0px !important;
    font-size: 14px;
    color: #000 !important;;
    background-color: transparent;
    border: none;
    border-bottom: 1px solid #575756;
    transition: all 0.2s;
  }
  
  .hs-input[type="checkbox"] {
    padding: 8px;
    font-size: 14px;
    color: #575756;
    background-color: transparent;
    border: none;
    border-bottom: 1px solid #575756;
    transition: all 0.2s;
    width: auto;
  }
  
  .hs-input::placeholder {
    color: #94a3b8;
    font-size: 14px;
  }
  
  .hs-input:focus {
    outline: none;
    border: none;
    border-bottom: 1px solid #575756;
   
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
    color: #ef4444;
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
`

const makeTwoColumnStyles = (targetId: string) => `
  #${targetId} form {
    display: grid !important;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    column-gap: 24px;
    row-gap: 16px;
  }
  #${targetId} .hs-form-field {
    width: 100% !important;
    margin-bottom: 0 !important;
  }
  #${targetId} .hs-form-field .input {
    width: 100% !important;
  }
  #${targetId} .hs_submit,
  #${targetId} .actions,
  #${targetId} .legal-consent-container,
  #${targetId} .submitted-message,
  #${targetId} .hs-error-msg,
  #${targetId} .hs_recaptcha {
    grid-column: 1 / -1;
    width: 100%;
  }
`

export default function HubSpotForm({
  title,
  description,
  image,
  formId,
  alt,
  targetId = 'hubspotSignupForm',
  onSubmitted,
  twoColumn = false,
  className,
}: HubSpotFormProps) {
  const [pageUrl, setPageUrl] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = window.location.href
      setPageUrl(url)
    }
  }, [])

  useEffect(() => {
    if (!pageUrl || !formId) {
      return
    }

    const styleElement = document.createElement('style')
    styleElement.textContent = hubspotStyles + (twoColumn ? makeTwoColumnStyles(targetId) : '')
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
          target: `#${targetId}`,
          css: '',
          onFormReady: (form: any) => {
            // Find the webpage_url field and set its value
            const webpageUrlField = document.querySelector('input[name="webpage_url"]')

            if (webpageUrlField) {
              ;(webpageUrlField as HTMLInputElement).value = pageUrl
            }
          },
          onFormSubmit: (form: any) => {
            // Form submitted
            // Safely read submitted values
            const data = new FormData(form)
            const firstName = (data.get('firstname') as string) || 'NA'
            const email = (data.get('email') as string) || 'NA'
            // console.log('Form submitted:', { firstName, email })
            if (typeof window._oktrk === 'function') {
              window._oktrk('send', {
                tag: 'ALL_FORMS_SUBMISSION',
                firstName,
                email,
              })
            }

            if (onSubmitted) {
              onSubmitted()
            }
          },
          onFormError: (error: any) => {
            // Form error
          },
        })
      }
    }

    document.body.appendChild(script)

    // Cleanup
    return () => {
      // Safely remove elements
      if (styleElement && document.head.contains(styleElement)) {
        document.head.removeChild(styleElement)
      }

      if (script && document.body.contains(script)) {
        document.body.removeChild(script)
      }

      const formContainer = document.getElementById(targetId)
      if (formContainer) {
        formContainer.innerHTML = ''
      }
    }
  }, [pageUrl, formId, targetId, onSubmitted, twoColumn])

  return (
    <div
      className={
        className ||
        'hubspot-form-container w-full max-w-full overflow-hidden rounded-lg bg-background_light_blue p-[20px] tab:p-[40px]'
      }
    >
      {title && <h2 className="main_text_big_semibold mb-[8px]">{title}</h2>}
      {description && <p className="mb-[32px]">{description}</p>}

      <div className="flex flex-row gap-[16px]">
        <div className="min-w-[200px] flex-1">
          <div id={targetId}></div>
        </div>

        {image && (
          <div className="h-[136px] w-[95px]">
            <Image src={image} alt={alt || 'HubSpot Form Image'} width={95} height={136} />
          </div>
        )}
      </div>
    </div>
  )
}
