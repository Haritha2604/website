import Image from 'next/image'
const styles = {
  container: 'flex gap-[10px] items-center',
  name: 'main_text_small_regular text-orange',
}
export default function Category(props: { name: string; svg: string }) {
  const { name, svg } = props
  return (
    <div className={styles.container}>
      <Image src={'/icons/' + svg + '.svg'} alt="" width={25} height={22} />
      <span className={styles.name}>{name}</span>
    </div>
  )
}
