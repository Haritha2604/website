import { Button } from 'components'
import { Location } from 'lib/types'
import Image from 'next/image'
import { useI18n } from '@/utils/i18n'

const styles = {
  container: ' grid grid-cols-2 desktop:grid-cols-5  gap-4 mb-12  ',
  client: 'flex items-center gap-4',
  name: 'body',
}
export default function KeyClients({ keyClients }: Pick<Location, 'keyClients'>) {
  const { t } = useI18n()
  if (!keyClients) return null
  return (
    <>
      <div className={styles.container}>
        {keyClients?.map((client, index: number) => {
          return (
            <div key={index} className={styles.client}>
              <Image src="/icons/dot.svg" alt="dot" width={10} height={10} />
              <h2 className={styles.name}>{client.name}</h2>
            </div>
          )
        })}
      </div>
      <Button
        link="/managed-services/customers/our-customers"
        text={t('go_to_zalaris_client_page')}
      />
    </>
  )
}
