import { useEffect } from 'react'

interface NewsletterModalProps {
  onClose: () => void
}

export default function NewsletterModal({ onClose }: NewsletterModalProps) {
  useEffect(() => {
    // Add keyboard event listener for escape key
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleEscKey)

    // Add HubSpot form script
    if (typeof window !== 'undefined') {
      const styleElement = document.createElement('style')
      styleElement.textContent = `
                /* Core styling for the newsletter modal */
                .newsletter-modal .hbspt-form {
                    font-family: proxima_nova_regular, sans-serif;
                    max-width: 100%;
                    background-color: #17245F;
                }
                
                /* Direct targeting of the actual form structure */
                .newsletter-modal form > .hs_email,
                .newsletter-modal form > .hs_country_list {
                    display: inline-block !important;
                    width: 48% !important;
                    vertical-align: top !important;
                }
                
                .newsletter-modal form > .hs_email {
                    margin-right: 4% !important;
                }
                
                /* Override any float that might be applied */
                .newsletter-modal .hs-form-field {
                    float: none !important;
                }
                
                /* Input field styling */
                .newsletter-modal .hs-input:not([type="checkbox"]) {
                    width: 100% !important;
                    padding: 8px 0px;
                    font-size: 14px;
                    color: white;
                    background-color: transparent;
                    border: none;
                    border-bottom: 1px solid white;
                    height: 40px;
                    box-sizing: border-box;
                }
                .newsletter-modal .hs-input:not(:invalid) {
                    color: white !important;
                }

                .newsletter-modal .hs-input:invalid {
                    color: white !important;
                }


                /* Fix checkbox styling */
                .newsletter-modal .hs-input[type="checkbox"] {
                    width: 21px !important;
                    height: 21px !important;
                    margin-right: 8px;
                }
                
            
                
                .newsletter-modal .hs-form-booleancheckbox-display {
                    display: flex;
                    align-items: flex-start;
                }
                
                /* Label styling */
                .newsletter-modal .hs-form-field label span {
                    
                    font-size: 14px;
                    font-weight: 600;
                    margin-bottom: 8px;
                    color: white;
                }
                
                /* Keep the required asterisk red */
                .newsletter-modal .hs-form-required {
                    color: #ff0000;
                    font-size: 14px;
                    margin-top: 4px;
                }
                
             
                
            
                
                /* Button styling */
                .newsletter-modal .hs-button.primary {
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
                    position: relative;
                }

              .newsletter-modal  .hs-error-msg .hs-main-font-element {
              color: white;
              }
                
                
                .newsletter-modal .hs-button.primary:hover {
                    background-color: #E9580C;
                }
                
                /* Legal text color */
                .newsletter-modal .legal-consent-container span p {
                    color: white;
                    font-size:14px;
                }

                .newsletter-modal .hs-input:not([type="checkbox"]):focus {
                    outline: none !important;
                    border-bottom: 1px solid #B8EBFF !important;
                    box-shadow: none !important;
                }

                 .newsletter-modal .legal-consent-container a,
                .newsletter-modal .hs-form-booleancheckbox p a {
                    color: #B8EBFF !important;
                    text-decoration: none;
                }
                
                .newsletter-modal .legal-consent-container a:hover,
                .newsletter-modal .hs-form-booleancheckbox p a:hover {
                    text-decoration: underline;
                }
                
             .newsletter-modal .submitted-message p {
                color: white !important;
            }

            .newsletter-modal .legal-consent-container {
                margin-top: 24px !important;
            }
            .newsletter-modal .hs-error-msg {
                color: #ef4444 !important;
                font-size: 14px !important;
                margin-top: 4px !important;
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
            formId: '07158e5e-38f1-4068-8ed6-a68b08f0b0f1', // Newsletter form ID
            region: 'eu1',
            target: '#newsletterHubspotForm',
            css: '',
          })
        }
      }

      document.body.appendChild(script)

      return () => {
        // Clean up
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleEscKey)

        if (styleElement && document.head.contains(styleElement)) {
          document.head.removeChild(styleElement)
        }

        if (script && document.body.contains(script)) {
          document.body.removeChild(script)
        }
      }
    }
  }, [onClose])

  // Prevent clicks inside the modal from closing it
  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={onClose}
    >
      <div
        className="newsletter-modal relative w-full max-w-[658px] rounded-lg bg-[#1B214F] p-8"
        onClick={handleModalClick}
      >
        {/* Close button */}
        <button
          className="absolute right-[10px] top-[10px] flex h-[35px] w-[35px] items-center justify-center rounded-full bg-[#B8EBFF] text-xl text-[#1B214F]"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>

        {/* Modal header */}
        <h2 className="mb-6 text-2xl font-semibold text-white">Sign up for Newsletter</h2>

        {/* HubSpot form container */}
        <div id="newsletterHubspotForm"></div>
      </div>
    </div>
  )
}
