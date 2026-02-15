import { Boolean, Image, SeoGeneral, Wysiwyg } from 'schemas/fields'

import camelCaseToNormal from 'utils/camelCaseToNormal'

export default function GeneralArticle(name: string, group?: string) {
  return {
    name: name,
    title: camelCaseToNormal(name),
    type: 'object',
    group: group,
    fields: [
      {
        name: 'leftColumn',
        title: 'Left Column',
        type: 'object',
        fields: [
          {
            name: 'heading',
            title: 'Heading',
            type: 'string',
          },
          Image(),
          Wysiwyg('content', 'Content'),

          Boolean('hasHubspotForm'),

          {
            name: 'hubSpotForm',
            title: 'HubSpot Form',
            type: 'object',
            hidden: ({ parent }: { parent: any }) => !parent?.hasHubspotForm,

            fields: [
              {
                name: 'buttonTitle',
                title: 'Button Title',
                type: 'string',
                description: 'Put Button Text.',
              },
              {
                name: 'title',
                title: 'Title',
                type: 'string',
                description: 'Put title if there is any title.Keep Empty if there is no title.',
              },

              {
                name: 'formId',
                title: 'Form ID',
                type: 'string',
                description: 'Please put HubSpot form ID.',
              },
            ],
          },
        ],
      },

      SeoGeneral(),
    ],
  }
}
