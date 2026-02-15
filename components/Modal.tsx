import { ProductType } from 'lib/types'
import Image from 'next/image'
import { useState } from 'react'

interface ModalProps {
  page: ProductType
}

const styles = {
  bottomImages: 'flex gap-[43px] desktop:flex-row flex-col justify-center',
  container: 'relative  w-[100%]',
  button: 'absolute left-[20px] top-[5px]',
  modal:
    'fixed top-0 left-0 w-full h-full flex justify-center items-center bg-black bg-opacity-50 z-50',
  modalContainer: 'bg-white p-[16px] rounded-lg',
  modalButton:
    'relative top-[.5rem] left-[1rem] w-[24px] h-[24px] bg-black  border-white rounded-full shadow-md transition-transform duration-250 transform hover:rotate-180 text-white',
  image: 'w-full h-auto',
}

const Modal = ({ page }: ModalProps) => {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalImage, setModalImage] = useState<string | null>(null)

  const openModal = (imageSrc: string | null) => {
    setModalOpen(true)
    setModalImage(imageSrc)
  }

  const closeModal = () => {
    setModalOpen(false)
    setModalImage(null)
  }
  return (
    <div>
      <div className={styles.bottomImages}>
        <div className={styles.container}>
          <button className={styles.button} onClick={() => openModal(page.image1)}>
            <Image src={`/icons/zoom.svg`} width={40} height={40} alt={'svg'} />
          </button>
          <Image
            src={page.image1}
            className={styles.image}
            width={0}
            height={0}
            sizes="100vw"
            alt={page.image1}
            onClick={() => openModal(page.image1)}
          />
        </div>
        <div className={styles.container}>
          <button className={styles.button} onClick={() => openModal(page.image2)}>
            <Image src={`/icons/zoom.svg`} width={40} height={40} alt={'zoom'} />
          </button>
          <Image
            src={page.image2}
            className={styles.image}
            width={0}
            height={0}
            sizes="100vw"
            alt={page.image2}
            onClick={() => openModal(page.image2)}
          />
        </div>
      </div>
      {/* Modal */}
      {modalOpen && (
        <div className={styles.modal}>
          <div className={styles.modalContainer}>
            <button className={styles.modalButton} onClick={closeModal}>
              X
            </button>
            {modalImage && <Image src={modalImage} alt="Modal" width={900} height={600} />}
          </div>
        </div>
      )}
    </div>
  )
}

export default Modal
