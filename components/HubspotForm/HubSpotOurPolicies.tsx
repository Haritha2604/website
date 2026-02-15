import Image from 'next/image'
import { useEffect, useState } from 'react'
declare global {
  interface Window {
    hbspt: any
  }
}

interface HubspotFormProps {
  formId: string
  buttonTitle?: string
  title?: string
}

export default function HubSpotOurPolicies({
  formId,
  buttonTitle = 'Send your message',
  title,
}: HubspotFormProps) {
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    if (!showForm) return
    if (!formId) return

    // Inject basic style for HubSpot form
    let styleElement: HTMLStyleElement | null = null
    if (typeof window !== 'undefined') {
      styleElement = document.createElement('style')
      styleElement.textContent = `
                 .hbspt-form {
                    font-family: proxima_nova_regular, sans-serif;
                    max-width: 100%;
                }
                
                .hs-form-field {
                    margin-bottom: 16px;
                    
                }
              
                      .hs-form.stacked fieldset {
                    max-width: 600px !important;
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
                    width: 100% !important;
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

              
            `
      document.head.appendChild(styleElement)
    }

    const script = document.createElement('script')
    script.src = '//js-eu1.hsforms.net/forms/embed/v2.js'
    script.async = true
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: '25644022',
          formId,
          region: 'eu1',
          target: '#hubspotOurPolicies',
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
      const formContainer = document.getElementById('hubspotOurPolicies')
      if (formContainer) {
        formContainer.innerHTML = ''
      }
    }
  }, [showForm, formId])

  return (
    <div className="mt-8">
      {title && <h2 className="main_text_big_semibold mb-[32px]">{title}</h2>}
      <button
        onClick={() => setShowForm((prev) => !prev)}
        className="flex items-center gap-2 rounded-full bg-[#E9580C] px-6 py-[8px] text-white transition-all hover:bg-opacity-90"
      >
        <span className="text-white">{buttonTitle}</span>
        <span
          className={`ml-[6px] mt-[2px] inline-block transition-transform ${showForm ? 'rotate-0' : 'rotate-180'}`}
        >
          <Image src={'/icons/chevron_up_white.svg'} alt="" width={16} height={16} />
        </span>
      </button>
      {showForm && (
        <div className="mt-[50px] w-full max-w-full overflow-hidden">
          <div id="hubspotOurPolicies" />
        </div>
      )}
    </div>
  )
}
