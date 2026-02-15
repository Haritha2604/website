import type { CertificationsPanelType } from 'lib/types'
import Image from 'next/image'

const certStyles = {
  container: 'w-full',
  wrapper:
    'max-w-[1511px] mx-auto px-[20px] tab:px-[50px] large:px-[100px] border border-gray-300 rounded-[16px] py-[35px] tab:py-[50px] large:py-[70px]',
  title:
    'text-center text-[26px] tab:text-[32px] desktop:text-[40px] font-bold mb-[30px] tab:mb-[60px]',
  grid: 'grid grid-cols-1 laptop:grid-cols-2 desktop:grid-cols-3 gap-[40px] desktop:gap-[60px]',
  card: 'flex flex-col items-center text-center',
  imageWrap: 'min-w-[165px] mb-[20px] tab:mb-[32px]',
  cardTitle: 'max-tab:mobile_TitleSmall_Semibold title_small_bold mb-[12px]',
  cardDesc: 'max-tab:mobile_text_regular main_text_big_regular',
}

export default function CertificatePanels({ panel }: { panel?: CertificationsPanelType }) {
  if (!panel || !panel.certificates || panel.certificates.length === 0) return null

  return (
    <div className={certStyles.container}>
      <div className={certStyles.wrapper}>
        <h2 className={certStyles.title}>{panel.title || 'Some of Certificates'}</h2>
        <div className={certStyles.grid}>
          {panel.certificates.map((certificate, index) => (
            <div key={index} className={certStyles.card}>
              <div className={certStyles.imageWrap}>
                {certificate.image && (
                  <Image
                    src={certificate.image}
                    alt={certificate.alt || 'Certificate Image'}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="h-auto w-full"
                  />
                )}
              </div>
              <h3 className={certStyles.cardTitle}>{certificate.title}</h3>
              {certificate.description && (
                <p className={certStyles.cardDesc}>{certificate.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
