import { defineField } from 'sanity'
export default function messagingPanel() {
  return defineField({
    name: 'messagingPanel',
    title: 'Messaging Panel',
    type: 'object',
    hidden: ({ document }) => !document?.hasMessagingPanel,
    fields: [
      defineField({
        name: 'quote',
        title: 'quote',
        type: 'text',
      }),
    ],
  })
}
