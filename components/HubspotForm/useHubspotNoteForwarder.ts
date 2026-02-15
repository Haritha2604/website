import { useEffect } from 'react'

export default function useHubspotNoteForwarder(answers: any) {
  useEffect(() => {
    function handler(e: any) {
      const detail = e?.detail || {}
      const email = detail?.email
      if (!email || !answers) return
      fetch('/api/hubspot/create-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, answers }),
      })
    }
    window.addEventListener('hubspotFormSubmitted', handler as any)
    return () => window.removeEventListener('hubspotFormSubmitted', handler as any)
  }, [answers])
}
