export default function SidebarMenu() {
  return {
    name: 'sidebarMenu',
    title: 'Sidebar Menu',
    type: 'object',
    fields: [
      {
        name: 'title',
        title: 'Title',
        type: 'string',
      },
      {
        name: 'menu',
        title: 'Menu',
        type: 'array',
        of: [
          {
            name: 'menu',
            title: 'Menu',
            type: 'object',
            fields: [
              {
                name: 'title',
                title: 'Title',
                type: 'string',
              },
              {
                name: 'slug',
                title: 'Slug',
                type: 'string',
              },
            ],
          },
        ],
      },
    ],
    options: {
      collapsible: false,
      collapsed: false,
    },
    readOnly: false,
    group: 'sidebarMenu',
  }
}
