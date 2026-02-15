export default function SectorIcon(name: string, color: string) {
  switch (name) {
    case 'icon_customer_industry':
      return <IndustrySvg color={color} />
    case 'icon_customer_health':
      return <HealthSvg color={color} />
    case 'icon_customer_travel':
      return <TravelSvg color={color} />
    case 'icon_customer_package':
      return <PackageSvg color={color} />
    case 'icon_customer_connected':
      return <ConnectedSvg color={color} />
    case 'customer_public_services_other_institutions':
      return <PublicSvg color={color} />
    case 'icon_customer_shoppingcart':
      return <RetailSvg color={color} />
    case 'icon_customer_product':
      return <ProductSvg color={color} />
    case 'icon_customer_electricity':
      return <ElectricitySvg color={color} />
    case 'icon_customer_technology':
      return <TechnologySvg color={color} />
  }
}
const RetailSvg = ({ color }: { color: string }) => {
  return (
    <svg width="31" height="29" viewBox="0 0 31 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M29.9998 1H26.0524L23.1289 21.6311H5.19426L1.15422 7.45851H25.1397"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.7827 27.8736C19.7848 27.8736 18.9758 27.0646 18.9758 26.0667C18.9758 25.0687 19.7848 24.2598 20.7827 24.2598C21.7806 24.2598 22.5896 25.0687 22.5896 26.0667C22.5896 27.0646 21.7806 27.8736 20.7827 27.8736Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.88428 27.8736C6.88635 27.8736 6.07737 27.0646 6.07737 26.0667C6.07737 25.0687 6.88635 24.2598 7.88428 24.2598C8.8822 24.2598 9.69118 25.0687 9.69118 26.0667C9.69118 27.0646 8.8822 27.8736 7.88428 27.8736Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.4685 12.1934H2.50772"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.7966 16.9102H3.85124"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.1507 7.45898L17.1599 21.6316"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.15871 7.45898L11.1834 21.6316"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
const PublicSvg = ({ color }: { color: string }) => {
  return (
    <svg width="22" height="29" viewBox="0 0 22 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1.01279 1H20.6899L20.676 10.0761C20.676 10.0761 21.4548 21.2566 10.8444 27.1389C0.238683 21.2519 1.01279 10.0761 1.01279 10.0761V1Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.57309 1L20.3853 13.8122"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.00181 7.54492L16.229 22.7721"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const IndustrySvg = ({ color }: { color: string }) => {
  return (
    <svg width="33" height="29" viewBox="0 0 33 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1.77411 23.8223H30.5267V27.1365H1.77411V23.8223Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.503 10.5684H28.5032V23.8252H24.503V10.5684Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.1436 10.5684H18.1439V23.8252H14.1436V10.5684Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.04789 10.5684H8.01105V23.8252H4.04789V10.5684Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.79848 10.566H30.4769C30.7921 10.5846 31.0656 10.3435 31.0841 10.0237C31.098 9.80585 30.9868 9.6019 30.7967 9.49529L16.4691 1.08691C16.2698 0.97103 16.0241 0.97103 15.8248 1.08691L1.49719 9.49529C1.22371 9.65752 1.13101 10.0052 1.28861 10.2833C1.39522 10.4641 1.5899 10.5753 1.79848 10.5707V10.566Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.1451 8.22414C17.239 8.22414 18.1243 7.33881 18.1243 6.24488C18.1243 5.15096 17.239 4.26562 16.1451 4.26562C15.0511 4.26562 14.1658 5.15096 14.1658 6.24488C14.1658 7.33881 15.0511 8.22414 16.1451 8.22414Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const HealthSvg = ({ color }: { color: string }) => {
  return (
    <svg width="33" height="29" viewBox="0 0 33 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.34922 3.34981C4.85086 1.84353 6.89013 0.995384 9.01746 1.00002C11.1402 0.995384 13.1794 1.8389 14.6764 3.34981L16.0483 4.71242L17.4109 3.34981C18.9079 1.84353 20.9472 0.995384 23.0699 1.00002C27.496 1.00002 31.0879 4.58264 31.0925 9.00878C31.0925 11.1361 30.249 13.1754 28.7474 14.6817L16.6415 26.7875C16.3171 27.1166 15.7888 27.1166 15.4597 26.7921C15.4597 26.7921 15.4597 26.7921 15.4551 26.7875L3.34922 14.6817C0.220797 11.5579 0.216162 6.48751 3.33995 3.35908C3.33995 3.35908 3.34459 3.35445 3.34922 3.34981Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5222 11.97H23.8668L20.5669 7.41406L16.0666 16.8179L11.3114 10.0049L9.82365 11.97H1.55998"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const TravelSvg = ({ color }: { color: string }) => {
  return (
    <svg width="31" height="28" viewBox="0 0 31 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M29.755 15.8848H17.8147C9.97493 15.8848 5.87436 19.2579 5.87436 23.377C5.87436 24.2296 6.56937 24.9246 7.42192 24.9246H29.755"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.30789 21.1684H13.9855V16.1875"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.4287 17.9902H22.5401V21.1688H16.4287V17.9902Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.755 21.1688H24.8714V17.9902H29.755"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.755 27.2598H1"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.46604 8.46897H5.93156L2.95227 6.03179V4.57227H20.3647C22.9918 4.57227 25.1417 5.84182 25.1417 8.46897H20.9763H17.8163L10.1016 12.9078H5.88059L10.0414 8.46897H8.47531H8.46604Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.95758 4.57237H7.86436L5.01945 1H2.95758V4.57237Z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.1222 8.46875H8.46913"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const PackageSvg = ({ color }: { color: string }) => {
  return (
    <svg width="38" height="31" viewBox="0 0 38 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M18.9008 8.06718L5.71094 4.53633L18.9008 1L32.0852 4.53633L18.9008 8.06718Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.71094 11.6914V25.8422L18.9008 29.9661L32.0852 25.8422V11.6914"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.9013 8.06795L14.1844 13.96L1 10.4292L5.71145 4.53711"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.9023 8.06795L23.6138 13.96L36.7982 10.4292L32.0867 4.53711"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.9023 1V8.06718"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const ConnectedSvg = ({ color }: { color: string }) => {
  return (
    <svg width="26" height="29" viewBox="0 0 26 29" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12.882 6.70312V9.63571"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.882 18.9219V21.8545"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8804 6.69838C11.3069 6.69838 10.0312 5.42275 10.0312 3.84919C10.0312 2.27563 11.3069 1 12.8804 1C14.454 1 15.7296 2.27563 15.7296 3.84919C15.7296 5.42275 14.454 6.69838 12.8804 6.69838Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8804 27.5499C11.3069 27.5499 10.0312 26.2743 10.0312 24.7008C10.0312 23.1272 11.3069 21.8516 12.8804 21.8516C14.454 21.8516 15.7296 23.1272 15.7296 24.7008C15.7296 26.2743 14.454 27.5499 12.8804 27.5499Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.31584 10.4883L8.85463 11.9569"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.894 16.5977L19.4328 18.0616"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.84919 11.9152C2.27562 11.9152 0.999999 10.6396 0.999999 9.06599C0.999999 7.49242 2.27562 6.2168 3.84919 6.2168C5.42275 6.2168 6.69838 7.49242 6.69838 9.06599C6.69838 10.6396 5.42275 11.9152 3.84919 11.9152Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.9039 22.339C20.3303 22.339 19.0547 21.0634 19.0547 19.4898C19.0547 17.9163 20.3303 16.6406 21.9039 16.6406C23.4774 16.6406 24.7531 17.9163 24.7531 19.4898C24.7531 21.0634 23.4774 22.339 21.9039 22.339Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.31584 18.0616L8.85463 16.5977"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.894 11.9569L19.4328 10.4883"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.84919 22.339C2.27562 22.339 0.999999 21.0634 0.999999 19.4898C0.999999 17.9163 2.27562 16.6406 3.84919 16.6406C5.42275 16.6406 6.69838 17.9163 6.69838 19.4898C6.69838 21.0634 5.42275 22.339 3.84919 22.339Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.9039 11.9152C20.3303 11.9152 19.0547 10.6396 19.0547 9.06599C19.0547 7.49242 20.3303 6.2168 21.9039 6.2168C23.4774 6.2168 24.7531 7.49242 24.7531 9.06599C24.7531 10.6396 23.4774 11.9152 21.9039 11.9152Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8766 18.919C10.3128 18.919 8.2345 16.8406 8.2345 14.2769C8.2345 11.7131 10.3128 9.63477 12.8766 9.63477C15.4404 9.63477 17.5187 11.7131 17.5187 14.2769C17.5187 16.8406 15.4404 18.919 12.8766 18.919Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const ProductSvg = ({ color }: { color: string }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="29" viewBox="0 0 22 29" fill="none">
      <path
        d="M1.01254 1H20.6897L20.6758 10.0761C20.6758 10.0761 21.4545 21.2566 10.8442 27.1389C0.238438 21.2519 1.01254 10.0761 1.01254 10.0761V1Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.57284 1L20.385 13.8122"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.00156 7.54492L16.2288 22.7721"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const ElectricitySvg = ({ color }: { color: string }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path
        d="M22.9497 15.8622L11.6095 4.80469L14.8489 13.8185L9.22743 16.0754L20.1969 27.0171L17.2587 18.0543L22.9497 15.8622Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.0942 3.90573V1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.0942 30.8178V27.9121"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.60596 7.42288L5.55295 5.36523"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.6372 26.4514L24.5796 24.3984"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.08643 15.9082H1.1807"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.0005 15.9082H28.0948"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.60596 24.3984L5.55295 26.4514"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.6372 5.36523L24.5796 7.42288"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const TechnologySvg = ({ color }: { color: string }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
      <path
        d="M3.69577 3.62695H24.3711V24.3023H3.69577V3.62695Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.90126 7.82617H20.1758V20.1007H7.90126V7.82617Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.382 6.75195H27"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.382 11.5605H27"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.382 16.3711H27"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.382 21.1797H27"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.70312 21.1797H1.08512"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.70312 16.3711H1.08512"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.70312 11.5605H1.08512"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.70312 6.75195H1.08512"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.83203 3.61801V1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6406 3.61801V1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.4453 3.61801V1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.2537 3.61801V1"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.2539 24.2988V26.9168"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.4453 24.2988V26.9168"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6406 24.2988V26.9168"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.83203 24.2988V26.9168"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
