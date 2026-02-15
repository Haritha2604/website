import Image from 'next/image'

interface CustomerQuote {
  quote: string
  image: string
  customerName: string
  customerJobTitle: string
  alt: string
}

const style = {
  container:
    'flex p-[30px] desktop:p-[60px] flex-col gap-[24px] desktop:gap-[60px] justify-center items-start rounded-[20px] relative shadow-[0_0_10px_0_rgba(0,0,0,0.25)]',
  quoteSignTop:
    'w-[55px] h-[58px] font-[auto] text-[128px] font-semibold leading-[58px] text-[#18b2e8] tracking-[1.28px] absolute top-[-0.19px] left-[40px] text-left',
  quoteSignBottom:
    'w-[55px] h-[58px] font-[auto] text-[128px] font-semibold leading-[58px] text-[#18b2e8] tracking-[1.28px] absolute bottom-[-60.323px] right-[40px] text-left',
  quoteText: 'mobile_text_regular tab:title_small_regular  text-left',
  imageTextContainer:
    'flex  gap-[28px] justify-center items-starts desktop:items-center flex-col desktop:flex-row ',
  imageWrapper: ' ',
  textWrapper: 'flex w-[262px] flex-col gap-[12px] items-start ',
  customerName: 'mobile_TitleMedium_Semibold relative text-left',
  customerJobTitle: 'mobile_TitleSmall_Regular text-left',
}

const CustomerQuotePanel: React.FC<CustomerQuote> = ({
  quote,
  image,
  customerName,
  customerJobTitle,
  alt,
}) => {
  return (
    <div className={style.container}>
      <span className={style.quoteSignTop}>“</span>
      <span className={style.quoteText}>{quote}</span>
      <div className={style.imageTextContainer}>
        {image && (
          <div className={style.imageWrapper}>
            <Image
              src={image}
              width={150}
              height={77}
              alt={alt || 'Customer Quote Panel Image'}
              className="rounded-lg"
            />
          </div>
        )}
        <div className={style.textWrapper}>
          <span className={style.customerName}>{customerName}</span>
          <span className={style.customerJobTitle}>{customerJobTitle}</span>
        </div>
      </div>
      <span className={style.quoteSignBottom}>”</span>
    </div>
  )
}

export default CustomerQuotePanel
