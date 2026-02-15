import { Button, Description, Image } from '../fields'
export default function globalSmbPanel() {
  return {
    name: 'globalSmbPanel',
    title: 'Global SMB Panel',
    type: 'array',
    hidden: ({ document }: { document: any }) => !document?.hasGlobalAndSMBPanel,

    of: [
      {
        type: 'object',
        fields: [
          {
            name: 'backgroundColor',
            title: 'Back Ground Color',
            type: 'string',
            options: {
              list: [
                {
                  title: 'Darkest Blue',
                  value: 'darkestBlue',
                },
                {
                  title: 'Normal Blue',
                  value: 'normalBlue',
                },
              ],
            },
          },
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
          },
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          Description(),
          Image('image'),
          Button('button'),
        ],
      },
    ],
  }
}
