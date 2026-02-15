import { SidebarWebinarsType, WebinarItem } from 'lib/types'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Button from '@/components/Button'

import { DateComponent, TimeComponent } from '../Date'

const style = {
  title: 'button_semibold text-dark_blue uppercase mb-[20px]',
  timeDateSidebar: 'flex gap-[16px] items-center',
  pastWebinar: 'flex flex-col gap-[8px] mb-[16px]',
  webinarSidebar: 'flex flex-col gap-[52px]',
}

type Props = {
  sidebarWebinars?: SidebarWebinarsType
  basePath: string
}

const SidebarWebinarList: React.FC<Props> = ({ sidebarWebinars, basePath }) => {
  if (!sidebarWebinars) return null

  const renderWebinarItems = (items?: WebinarItem[]) =>
    items?.map((webinar) => {
      const href = `/${basePath.replace(/^\/|\/$/g, '')}/resources/events-webinars/${webinar.slug}`
      return (
        <li key={webinar._id} className="mb-[8px]">
          <Link href={href} aria-label={`${webinar.title}`}>
            <h6 className="hover:text-dark_blue_3">{webinar.title}</h6>
          </Link>
        </li>
      )
    })

  return (
    <div className={style.webinarSidebar}>
      {sidebarWebinars.pastWebinarsOnDemandSidebar && (
        <div>
          {sidebarWebinars.pastWebinarsOnDemandSidebar.title && (
            <h6 className={style.title}>{sidebarWebinars.pastWebinarsOnDemandSidebar.title}</h6>
          )}
          <ul className={style.pastWebinar}>
            {renderWebinarItems(sidebarWebinars.pastWebinarsOnDemandSidebar.pastWebinarsOnDemand)}
          </ul>
          {sidebarWebinars.pastWebinarsOnDemandSidebar.button?.text?.customText && (
            <Button
              link={`/${basePath}/resources/events-webinars/past-webinars`}
              text={sidebarWebinars.pastWebinarsOnDemandSidebar.button.text.customText}
            />
          )}
        </div>
      )}

      {sidebarWebinars.pastEventsInPersonSidebar && (
        <div>
          {sidebarWebinars.pastEventsInPersonSidebar.title && (
            <h6 className={style.title}>{sidebarWebinars.pastEventsInPersonSidebar.title}</h6>
          )}
          <ul className={style.pastWebinar}>
            {renderWebinarItems(sidebarWebinars.pastEventsInPersonSidebar.pastEventsInPerson)}
          </ul>
          {sidebarWebinars.pastEventsInPersonSidebar.button?.text?.customText && (
            <Button
              link={`/${basePath}/resources/events-webinars/past-events`}
              text={sidebarWebinars.pastEventsInPersonSidebar.button.text.customText}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default SidebarWebinarList
