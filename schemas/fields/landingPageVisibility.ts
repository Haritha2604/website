import { defineField } from '@sanity/types'

export default function LandingPageVisibility(landingPageVisibility: boolean = false) {
  return defineField({
    name: 'visibility',
    title: 'Visibility',
    type: 'object',
    hidden: () => landingPageVisibility,
    fields: [
      {
        name: 'mainLandingPage',
        title: 'Main Landing Page',
        type: 'boolean',
        description: 'Check this box to show the product landing page',
        options: {
          layout: 'checkbox',
        },
        initialValue: true,
      },
      {
        name: 'consultingLandingPage',
        title: 'Consulting Landing Page',
        type: 'boolean',
        description: 'Check this box to show the corporate landing page',
        options: {
          layout: 'checkbox',
        },
        initialValue: true,
      },
      {
        name: 'outsourcingLandingPage',
        title: 'Outsourcing Landing Page',
        type: 'boolean',
        description: 'Check this box to show the corporate landing page',
        options: {
          layout: 'checkbox',
        },
        initialValue: true,
      },
    ],
  })
}
