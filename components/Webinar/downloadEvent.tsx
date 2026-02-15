import { getDate, getHours, getMinutes, getMonth, getYear, parseISO } from 'date-fns'
import { createEvent, EventAttributes } from 'ics'
import { WebinarType } from 'lib/types'
import Image from 'next/image'

interface WebinarCardProps {
  webinar: WebinarType
}

function parseDurationForICS(durationStr: string | undefined) {
  const obj: { days?: number; hours?: number } = {}
  if (!durationStr) return obj
  const dayMatch = durationStr.match(/(\d+)\s*day(s)?/i)
  const hourMatch = durationStr.match(/(\d+)\s*hour(s)?/i)
  if (dayMatch) obj.days = parseInt(dayMatch[1], 10)
  if (hourMatch) obj.hours = parseInt(hourMatch[1], 10)
  return obj
}

const WebinarCard = ({ webinar }: WebinarCardProps) => {
  const handleDownloadICS = () => {
    const { title, date, description, slug, duration, location, organizerName, organizerEmail } =
      webinar

    // Parse the date string using date-fns
    const eventDate = parseISO(date!)
    const year = getYear(eventDate)
    const month = getMonth(eventDate) + 1 // Months are 0-based in JS, so add 1
    const day = getDate(eventDate)
    const hours = getHours(eventDate)
    const minutes = getMinutes(eventDate)

    // Create the event object for ICS
    const event: EventAttributes = {
      start: [year, month, day, hours, minutes],
      duration: parseDurationForICS(duration), // Use the parsed duration object
      title,
      description,
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/insights/webinars/${slug}`,
      location,
      status: 'CONFIRMED',
      organizer: {
        name: ` ${organizerName}`,
        email: `${organizerEmail}`,
      },
      alarms: [
        {
          action: 'display',
          description: `Reminder for ${title}`,
          trigger: { hours: 0, minutes: 15 },
        },
      ],
    }

    // Generate the ICS event file
    createEvent(event, (error, value) => {
      if (error) {
        console.error('ICS creation error: ', error)
        return
      }

      const blob = new Blob([value], { type: 'text/calendar' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${title}.ics`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    })
  }

  return (
    <div>
      <button onClick={handleDownloadICS} className="flex items-center justify-center gap-[12px]">
        <Image src={'/icons/add_calender.svg'} width={30} height={30} alt="calendar" />
        Add to Calendar
      </button>
    </div>
  )
}

export default WebinarCard
