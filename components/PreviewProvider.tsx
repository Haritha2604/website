import { getClient } from 'lib/sanity.client'
import { useMemo } from 'react'

export default function PreviewProvider({
  children,
  token,
}: {
  children: React.ReactNode
  token: string
}) {
  const client = useMemo(() => getClient({ token }), [token])

  // Since LiveQueryProvider is no longer available, we'll just render children
  // This means live preview won't work, but the app will still function
  return <>{children}</>
}
