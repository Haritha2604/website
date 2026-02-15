import { defineField } from 'sanity'
import { Wysiwyg } from '../fields'
export default function mainOverViewPanel() {
  return defineField({
    name: 'mainOverViewPanel',
    title: 'Main Overview Panel Version One',
    type: 'object',
    hidden: ({ document }) => !document?.hasMainOverviewPanelVersionOne,
    fields: [
      defineField({
        name: 'topTitle',
        title: 'Top Title',
        type: 'string',
      }),
      defineField({
        name: 'panelItems',
        title: 'Panel Items',
        type: 'array',
        of: [
          defineField({
            name: 'item',
            title: 'Item',
            type: 'object',
            fields: [
              defineField({
                name: 'title',
                title: 'Title',
                type: 'string',
              }),
              Wysiwyg('content', 'Content'),
            ],
          }),
        ],
      }),
    ],
  })
}
