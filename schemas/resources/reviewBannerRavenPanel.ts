// schemas/resources/reviewBannerRavenPanel.ts
import { defineField } from 'sanity'
import { Image } from '../fields'

export default function ReviewBannerRavenPanel({ useParent = true } = {}) {
  return defineField({
    name: 'reviewBannerRavenPanel',
    title: 'Review Banner Raven Panel',
    type: 'object',
    hidden: ({ document, parent }) =>
      useParent ? !parent?.hasReviewBannerRavenPanel : !document?.hasReviewBannerRavenPanel,
    fields: [
      Image(),
      defineField({
        name: 'link',
        title: 'Link',
        type: 'url',
        validation: (Rule) =>
          Rule.uri({
            scheme: ['http', 'https'],
          }),
      }),
    ],
  })
}
