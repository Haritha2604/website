import { Client } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

const styles = {
  container:
    'bg-white rounded-lg drop-shadow-md py-[22px] px-[22px] w-full h-fit flex flex-col gap-y-[19px]',
  item: 'flex items-center gap-x-[25px]',
  image: 'bg-additional_light_orange  rounded-xl w-[60px] h-[60px] flex justify-center',
  name: 'text-orange',
  value: 'main_text_medium_regular',
}
export default function CardCustomer(client: Client) {
  const { customerStory, sector } = client
  const { t } = useI18n()
  return (
    <div className={styles.container}>
      <Item name={t('sector')} value={sector?.name} svg={'/icons/' + sector.svg + '.svg'} />
      <Item name={t('employees')} value={customerStory?.employees} svg="/icons/employees.svg" />
      <Item name={t('location')} value={customerStory?.location} svg="/icons/location.svg" />
      <Item
        name={t('client_since')}
        value={customerStory?.joinedYear}
        svg="/icons/client_since.svg"
      />
    </div>
  )
}

type ItemProps = {
  name: string
  value: string | number
  svg: string
}
const Item = (props: ItemProps) => {
  const { name, value, svg } = props
  return (
    <div className={styles.item}>
      <div className={styles.image}>
        <Image src={svg} alt="" width={32} height={60} />
      </div>

      <div className="">
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.value}> {value} </span>
      </div>
    </div>
  )
}
