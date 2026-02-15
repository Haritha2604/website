import pageUrlsList from './pageUrlsList'

export function MenuWithoutSubmenu(name: string) {
  return {
    name,
    title: name.toUpperCase(),
    type: 'object',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      {
        name: 'pageType',
        title: 'Page, Reference Page or External Url',
        description: 'Reference page includes product group and Product Category',
        type: 'string',
        options: {
          list: [
            { title: 'Page', value: 'page' },
            { title: 'Reference Page', value: 'referencePage' },
            { title: 'External Url', value: 'externalUrl' },
          ],
          layout: 'radio',
          direction: 'horizontal',
        },
      },
      {
        name: 'page',
        title: 'Page',
        type: 'string',
        hidden: ({ parent }: { parent: any }) => parent?.pageType !== 'page',
        options: {
          list: pageUrlsList,
        },
      },
      {
        name: 'referencePage',
        title: 'Reference Page',
        type: 'reference',
        hidden: ({ parent }: { parent: any }) => parent?.pageType !== 'referencePage',
        to: [
          { type: 'sustainabilityModule' },
          { type: 'productGroupV2' },
          { type: 'productCategoryV2' },
        ],
        options: {
          filter: ({ document }: { document: any }) => ({
            filter: 'language == $lang',
            params: { lang: document?.language },
          }),
        },
      },
      {
        name: 'externalUrl',
        title: 'External Url',
        type: 'url',
        hidden: ({ parent }: { parent: any }) => parent?.pageType !== 'externalUrl',
      },
    ],
    preview: {
      select: {
        title: 'title',
      },
      prepare(selection: PreviewSelection) {
        return {
          title: selection.title,
        }
      },
    },
  }
}
