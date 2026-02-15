import { useEffect } from 'react'

declare global {
  interface Window {
    hbspt: any
  }
}

interface HubSpotSignupFormProps {
  formId: string
  className?: string
  title?: string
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

 
  
  .hs-input:not([type="checkbox"]) {
    width: 100%;
    padding: 8px 0px;
    font-size: 14px;
    color: #000 !important;
    background-color: transparent;
    border: none;
    border-bottom: 1px solid #575756;
    transition: all 0.2s;
  }

select.hs-input:invalid {
  color: #575756 !important;
}
select.hs-input:not(:invalid) {
  color: #000 !important;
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

export default function HubSpotSignupForm({
  formId,
  className = '',
  title,
}: HubSpotSignupFormProps) {
  useEffect(() => {
    // Add custom styles
    const styleElement = document.createElement('style')
    styleElement.textContent = hubspotStyles
    document.head.appendChild(styleElement)

    // Load HubSpot form
    const script = document.createElement('script')
    script.src = '//js-eu1.hsforms.net/forms/embed/v2.js'
    script.async = true
    script.onload = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId: '25644022',
          formId: formId,
          region: 'eu1',
          target: '#hubspotSignupForm',
          css: '',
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
    }
  }, [formId])

  return (
    <div
      className={`hubspot-form-container w-full max-w-full overflow-hidden rounded-lg bg-background_light_blue p-[40px]`}
    >
      {title && <h2 className="main_text_big_semibold mb-[32px]">{title}</h2>}
      <div id="hubspotSignupForm"></div>
    </div>
  )
}
