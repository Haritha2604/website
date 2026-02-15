import { Button } from 'schemas/fields'

import { menusList } from './secondarySubMenusList'

export function MenuWithSubMenu(name: string, isCorporateGlobal: boolean) {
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
        name: 'hasSubMenus',
        title: 'Has SubMenus',
        type: 'boolean',
        initialValue: false,
      },
      menusList('page', ({ parent }: { parent: ParentType | null }) =>
        parent ? parent.hasSubMenus : false,
      ),
      {
        name: 'hasMainMenuLandingPage',
        title: 'Has Main Menu Landing Page',
        type: 'boolean',
        initialValue: false,
        hidden: ({ parent }: { parent: ParentType }) => !parent.hasSubMenus,
      },
      {
        name: 'mainMenuLandingPage',
        title: 'Main Menu Landing Page',
        type: 'object',
        hidden: ({ parent }: { parent: ParentType }) => !parent.hasMainMenuLandingPage,
        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          menusList('page'),
        ],
      },
      {
        name: 'message',
        title: 'Message',
        type: 'text',
        hidden: ({ parent }: { parent: ParentType }) => !parent.hasSubMenus,
      },
      {
        name: 'featuredResources',
        title: 'Featured Resources',
        type: 'object',
        options: {
          collapsible: true,
          collapsed: true,
        },
        hidden: ({ parent }: { parent: ParentType }) => isCorporateGlobal || !parent.hasSubMenus,

        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          {
            name: 'description',
            title: 'Description',
            type: 'string',
          },
          {
            name: 'resources',
            title: ' Resources',
            type: 'reference',
            to: [{ type: 'blog' }, { type: 'webinar' }],
          },
          Button('button'),
        ],
      },
      {
        name: 'featuredWebcast',
        title: 'Featured Webcast',
        type: 'object',
        options: {
          collapsible: true,
          collapsed: true,
        },
        hidden: ({ parent }: { parent: ParentType }) => !isCorporateGlobal || !parent.hasSubMenus,

        fields: [
          {
            name: 'title',
            title: 'Title',
            type: 'string',
          },
          {
            name: 'description',
            title: 'Description',
            type: 'string',
          },
          {
            name: 'image',
            title: ' Image',
            type: 'image',
          },
          Button('button'),
        ],
      },
      {
        name: 'subMenus',
        title: 'Sub Menus',
        type: 'array',
        of: [
          {
            title: 'Sub Menu',
            name: 'subMenu',
            type: 'object',
            fields: createSubMenuPageFields(),
          },
        ],
        hidden: ({ parent }: { parent: ParentType }) => !parent.hasSubMenus,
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

function createSubMenuPageFields() {
  return [
    {
      name: 'header',
      title: 'Header',
      type: 'string',
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'hasSecondarySubMenus',
      title: 'Has Secondary SubMenus',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'hasSubMenuLandingPage',
      title: 'Has Sub Menu Landing Page',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'subMenuLandingPage',
      title: 'Sub Menu Landing Page',
      type: 'object',
      hidden: ({ parent }: { parent: ParentType }) => !parent.hasSubMenuLandingPage,
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        menusList('page'),
      ],
    },
    {
      name: 'secondarySubMenus',
      title: 'Secondary Sub Menus',
      type: 'array',
      hidden: ({ parent }: { parent: ParentType }) =>
        (parent && !parent.hasSecondarySubMenus) ?? true,
      of: [
        {
          title: 'Secondary Sub Menu',
          name: 'secondarySubMenu',
          type: 'object',
          fields: [
            {
              title: 'Title',
              name: 'title',
              type: 'string',
            },
            menusList('page'),
          ],
        },
      ],
    },
    menusList(
      'page',
      ({ parent }: { parent: ParentType | null }) =>
        (parent && parent.hasSecondarySubMenus) ?? true,
    ),
  ]
}
