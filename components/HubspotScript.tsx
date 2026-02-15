import Script from 'next/script'

export default function HubspotScript() {
  return (
    <Script id="hubspot-script" src="//js.hsforms.net/forms/embed/v2.js" strategy="lazyOnload" />
  )
}
