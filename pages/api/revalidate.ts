import { NextApiRequest, NextApiResponse } from 'next'

// This is a webhook endpoint for Sanity to call when content changes
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { body } = req

    // Verify the webhook is from Sanity (optional but recommended)
    const token = req.headers.authorization?.replace('Bearer ', '')
    if (token !== process.env.SANITY_WEBHOOK_SECRET) {
      console.log('Invalid webhook token')
      return res.status(401).json({ message: 'Unauthorized' })
    }

    console.log('🔄 Webhook received:', body)

    // Extract the document type and ID from the webhook payload
    const { _type, _id, operation } = body

    if (!_type) {
      return res.status(400).json({ message: 'Missing _type in webhook payload' })
    }

    // Define which pages to revalidate based on content type
    const revalidationMap: { [key: string]: string[] } = {
      // Landing pages
      landingPage: ['/consulting', '/managed-services', '/'],
      whoWeServe: ['/who-we-serve'],

      clients: ['/consulting/customers/our-customers', '/managed-services/customers/our-customers'],

      // Insights and shared content
      insights: [
        '/consulting/customers/customer-stories',
        '/managed-services/customers/customer-stories',
        '/consulting/resources/customer-stories',
        '/managed-services/resources/customer-stories',
        '/consulting/customers/our-customers',
        '/managed-services/customers/our-customers',
        '/consulting/resources/events-webinars',
        '/managed-services/resources/events-webinars',
        '/consulting/resources/resource-library',
        '/managed-services/resources/resource-library',
        '/consulting/resources/blog',
        '/managed-services/resources/blog',
      ],
      blog: ['/consulting/resources/blog', '/managed-services/resources/blog'],
    }

    // Get the pages to revalidate for this content type
    const pagesToRevalidate = revalidationMap[_type] || []

    console.log(`📋 Content type: ${_type}`)
    console.log(`📋 Pages to revalidate: ${pagesToRevalidate.length}`)
    console.log(`📋 Pages:`, pagesToRevalidate)

    if (pagesToRevalidate.length > 0) {
      console.log(`🔄 Revalidating pages for ${_type}:`, pagesToRevalidate)

      // Force immediate page rebuilds using Next.js revalidation
      for (const page of pagesToRevalidate) {
        try {
          console.log(`🔄 Revalidating page: ${page}`)

          // Use Next.js built-in revalidation (simpler and more reliable)
          await res.revalidate(page)

          console.log(`✅ Successfully revalidated: ${page}`)
        } catch (error) {
          console.error(`❌ Failed to revalidate ${page}:`, error)
        }
      }
    } else {
      console.log(`⚠️ No pages configured for revalidation for content type: ${_type}`)
    }

    // Mark content type for revalidation
    console.log(`🏷️ Marking content type for revalidation: ${_type}`)

    return res.json({
      message: 'Revalidation successful',
      revalidatedPages: pagesToRevalidate,
      revalidatedTag: _type,
    })
  } catch (error) {
    console.error('❌ Webhook error:', error)
    return res.status(500).json({ message: 'Internal server error' })
  }
}
