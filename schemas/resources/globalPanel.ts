import { Button, Description, Image } from '../fields'
export default function globalPanel() {
  return {
    name: 'globalPanel',
    title: 'Global Panel',
    type: 'object',
    hidden: ({ document }: { document: any }) => !document?.hasGlobalPanel,
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      Description(),
      Image('image'),
      Button('button'),
    ],
  }
}
