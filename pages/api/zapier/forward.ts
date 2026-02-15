import type { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { event, ...rest } = req.body || {}

  // -------------------------------------------------------------------
  // 🔧 Define Zapier event mapping here — add new events easily later.
  // -------------------------------------------------------------------
  let url: string | undefined

  switch (event) {
    case 'eu_pay_transparency_survey_submission':
      url = process.env.ZAPIER_SURVEY_HOOK_URL
      break

    // Default (fallback)
    default:
      url = process.env.ZAPIER_HOOK_URL
      break
  }

  if (!url) {
    return res.status(500).json({
      error: `Missing Zapier hook URL for event: ${event || 'unknown'}`,
    })
  }

  // -------------------------------------------------------------------
  // 📨 Forward to Zapier
  // -------------------------------------------------------------------
  try {
    const payload = {
      receivedAt: new Date().toISOString(),
      event,
      ...rest,
    }

    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!r.ok) {
      const text = await r.text().catch(() => '')
      return res.status(502).json({
        ok: false,
        error: `Zapier returned ${r.status}: ${text}`,
      })
    }

    return res.status(200).json({ ok: true })
  } catch (err: any) {
    console.error('Zapier forward failed:', err)
    return res.status(500).json({ ok: false, error: 'Zapier forward failed' })
  }
}
