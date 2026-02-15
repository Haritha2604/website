import Image from 'next/image'
import { PortableTextBlock } from 'sanity'

import Button from '../Button'
import Wysiwyg from '../Wysiwyg'

interface BoxContent {
  content: PortableTextBlock
  image: string
  button: {
    link: string
    text: {
      customText: string
    }
  }
}

interface ProductConsultingProps {
  item: {
    heading: string
    leftBox: BoxContent
    rightBox: BoxContent
  }
}

const ProductConsulting = ({ item }: ProductConsultingProps) => {
  const styles = {
    heading: 'title text-center mb-[33px]',
    container: 'flex gap-[40px] w-full justify-center items-center flex-col  desktop:flex-row',
    boxOne: {
      base: 'border-dark_blue border-[1px] rounded-[10px] py-[50px] w-full  desktop:w-1/2 justify-center flex flex-col items-center',
      imageContainer:
        'flex gap-[74px] mb-[44px] justify-center px-[96px] flex-col desktop:flex-row',
      buttonContainer: 'w-full flex justify-center',
    },
    boxTwo: {
      base: 'border-sap_yellow border-[1px] rounded-[10px] py-[50px] px-[96px] w-full desktop:w-1/2 justify-center flex flex-col items-center',
      imageContainer: 'flex gap-[74px] mb-[44px] justify-center',
    },
  }

  return (
    <>
      <h1 className={styles.heading}>{item.heading}</h1>
      <div className={styles.container}>
        <div className={styles.boxOne.base}>
          <div className={styles.boxOne.imageContainer}>
            <Wysiwyg content={item.leftBox.content} />
            <Image
              src={item.leftBox.image}
              alt="Category Image"
              width={199}
              height={77}
              className="h-[77px] w-auto"
            />
          </div>
          {item?.leftBox?.button?.text?.customText && (
            <Button
              variant="investor"
              link={item.leftBox.button.link}
              text={item.leftBox.button.text.customText}
              isExternal={true}
            />
          )}
        </div>

        <div className={styles.boxTwo.base}>
          <div className={styles.boxTwo.imageContainer}>
            <Wysiwyg content={item.rightBox.content} />
            <Image
              src={item.rightBox.image}
              alt="Category Image"
              width={199}
              height={77}
              className="h-[77px] w-auto"
            />
          </div>

          {item?.rightBox?.button?.text?.customText && (
            <Button
              variant="investor"
              link={item.rightBox.button.link}
              text={item.rightBox.button.text.customText}
              isExternal={true}
            />
          )}
        </div>
      </div>
    </>
  )
}

export default ProductConsulting
