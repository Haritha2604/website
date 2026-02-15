import { Button } from 'components'
import { ButtonVariant, WebinarType } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'

import { DateComponent, TimeComponent } from '../Date'

const styles = {
  webinar: 'mb-[52px] grid laptop:grid-cols-2 grid-cols-1 gap-x-[39px] gap-y-[60px]',
  webinarContainer:
    'flex flex-col w-full transition p-[16px] rounded-[10px] cursor-pointer bg-white',
  webinarContent: 'grid grid-cols-2 gap-[20px]',
  webinarContentContainer: 'flex flex-col gap-[16px] h-auto laptop:h-full',
  titleSmallBold: 'title_small_semibold mt-[32px] line-clamp-3',
  timeDateContent: 'flex gap-[16px] items-center',
  image: 'w-full h-auto min-h-[191px] object-cover rounded-[10px]',
  thumbnailImageclass: 'w-full rounded-[10px]',
}

interface WebinarWithButtonTitle extends WebinarType {
  buttonTitle?: string
}

export default function PopularWebinars({
  webinars,
  basePath,
  buttonVariant,
}: {
  webinars?: WebinarWithButtonTitle[]
  basePath: string
  buttonVariant?: ButtonVariant
}) {
  return (
    <div className={styles.webinar}>
      {webinars?.map((webinar) => {
        const webinarLink = `/${basePath}/resources/events-webinars/${webinar.slug}`
        const itemKey = webinar._id ?? webinar.slug // stable, unique key

        return (
          <div key={itemKey} className={styles.webinarContainer}>
            <span
              className={`text-button_medium card-badge-events inline-block self-start rounded-full px-[12px] py-[6px] font-bold ${
                webinar?.webinarType === 'upcomingWebinar'
                  ? 'text-dark_blue'
                  : webinar?.webinarType === 'onDemandWebinar'
                    ? 'text-dark_blue'
                    : webinar?.webinarType === 'upcomingEvent'
                      ? 'text-orange_300'
                      : webinar?.webinarType === 'pastEvent'
                        ? 'text-orange_300'
                        : 'text-dark_blue'
              } `}
            >
              {(() => {
                const type = webinar?.webinarType
                if (!type) return 'Unknown'
                if (type.includes('Webinar')) return 'Webinar'
                if (type.includes('Event')) return 'Event'
                return null
              })()}
            </span>

            {webinar?.image && (
              <Link href={webinarLink}>
                <Image
                  className={styles.thumbnailImageclass}
                  src={webinar?.thumbnailImage || webinar?.image}
                  width={0}
                  height={0}
                  sizes="100vw"
                  alt={webinar.alt || 'Webinar Image'}
                />
              </Link>
            )}

            <div className={styles.webinarContentContainer}>
              <Link href={webinarLink}>
                <h3 className={styles.titleSmallBold}>{webinar.title}</h3>
              </Link>

              {webinar.date_and_time && (
                <Link href={webinarLink}>
                  <div className={styles.webinarContent}>
                    <span className={styles.timeDateContent}>
                      <Image src="/icons/calender.svg" width={30} height={30} alt="calendar" />
                      {webinar.date_and_time}
                    </span>

                    {webinar.location && (
                      <span className={styles.timeDateContent}>
                        <Image src="/icons/location1.svg" width={30} height={30} alt="location" />
                        {webinar.location}
                      </span>
                    )}
                  </div>
                </Link>
              )}

              <Link href={webinarLink}>
                <p className="line-clamp-3">{webinar.description}</p>
              </Link>
            </div>

            <div className="mt-[30px]">
              <Button
                link={webinarLink}
                text={webinar.buttonTitle || webinar.title}
                variant={buttonVariant}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
