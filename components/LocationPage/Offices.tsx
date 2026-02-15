import Address from 'components/LocationPage/Address'
import type { Location } from 'lib/types'

const styles = {
  addressContainer: 'grid grid-cols-1 tab:grid-cols-2 gap-[30px] laptop:grid-cols-3',
  officeGroup: '',
  titleContainer: 'h-[80px] tab:h-[130px] desktop:h-[80px]',
  title: 'title_small_semibold',
}

export default function Offices({ location, offices }: Pick<Location, 'location' | 'offices'>) {
  if (!offices) return null

  return (
    <>
      <div className={styles.addressContainer}>
        {offices?.map((office: any, index: number) => {
          if (!office.addresses || office.addresses.length === 0) return null

          return (
            <div key={index} className={styles.officeGroup}>
              {office.title && (
                <div className={styles.titleContainer}>
                  <h3 className={styles.title}>{office.title}</h3>
                </div>
              )}
              {office.addresses?.map((addressItem: any, addressIndex: number) => (
                <Address
                  key={`address-${index}-${addressIndex}`}
                  address={addressItem.address}
                  addressType={
                    addressItem.addressType === 'postal address'
                      ? 'Postal Address'
                      : 'Visiting Address'
                  }
                  phone={addressItem.phone}
                  fax={addressItem.fax}
                  mapLink={addressItem.mapLink}
                />
              ))}
            </div>
          )
        })}
      </div>
    </>
  )
}
