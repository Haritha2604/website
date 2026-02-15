import { tr } from 'date-fns/locale'

export default {
  name: 'redirects',
  title: 'Redirects',
  type: 'document',
  fields: [
    {
      name: 'sources',
      title: 'Old URL (Sources)',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'The old WordPress URL path (e.g., /old-about-us)',
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: 'destination',
      title: 'New URL (Destination)',
      type: 'string',
      description: 'The new Next.js URL path (e.g., /about)',
      validation: (Rule: any) => Rule.required().min(1),
    },
    {
      name: 'permanent',
      title: 'Permanent Redirect (301)',
      type: 'boolean',
      description: 'Use 301 for permanent redirects (better for SEO), 302 for temporary',
      initialValue: true,
    },
    {
      name: 'active',
      title: 'Active',
      type: 'boolean',
      description: 'Whether this redirect is currently active',
      initialValue: true,
    },
  ],

  preview: {
    select: {
      sources: 'sources',
      destination: 'destination',
      active: 'active',
    },
    prepare({ sources = [], destination, active }: any) {
      const count = sources.length
      const first = sources[0] || 'No source'
      const suffix = count > 1 ? ` (+${count - 1} more)` : ''
      return {
        title: first + suffix,
        subtitle: `${active ? ' 🟢  ' : '🔴  '}→ ${destination}`,
      }
    },
  },
}
