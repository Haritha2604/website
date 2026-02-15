import { Person } from 'lib/types'
import Image from 'next/image'

const styles = {
  title: 'text-[22px] tab:text-[28px] mb-[40px]',
  container: 'w-full grid grid-cols-1 midLarge:grid-cols-2 gap-[40px]',
  name: 'text-[24px] capitalize',
  position: 'main_text_medium pt-[5px] pb-[15px]',
  email: 'title_smallest_regular',
  phone: 'title_smallest_regular',
}
export default function ContactPeople({ title, people }: { title: string; people: Person[] }) {
  return (
    <>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.container}>
        {people.map((person, _i) => (
          <div
            key={_i}
            className="flex flex-col items-center gap-[40px] tab:items-start laptop:flex-row"
          >
            <Image
              src={person?.pictureUrl}
              width={185}
              height={179}
              alt={person.picture.alt || 'Contact Person Image'}
              className="rounded-[10px]"
            />
            <div>
              <p className={styles.name}>
                {person.firstName.trim()} {person.middleName?.trim()} {person.lastName.trim()}
              </p>
              <p className={styles.position}> {person.position} </p>
              <p className={styles.email}>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </p>
              <span className={styles.phone}>
                <a href={`tel:${person.phone}`}>{person.phone}</a>
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
