import { format, parseISO } from 'date-fns'
import { toZonedTime } from 'date-fns-tz'

export default function Date({ dateString }: { dateString: string }) {
  if (!dateString) return null

  const date = parseISO(dateString)
  return <time dateTime={dateString}>{format(date, 'LLLL	d, yyyy')}</time>
}

// Date component to display the formatted date using date-fns in 08.10.224 format
export const DateComponent = ({ dateString }: { dateString: string }) => {
  if (!dateString) return null

  const formattedDate = format(parseISO(dateString), 'dd.MM.yyyy')

  return formattedDate
}

export const TimeComponent = ({ timeString }: { timeString: string }) => {
  if (!timeString) return null

  const date = parseISO(timeString)
  const timeZone = 'Europe/Berlin'

  const zonedDate = toZonedTime(date, timeZone)

  const formattedTime = format(zonedDate, 'HH:mm')

  return `${formattedTime} CET`
}
