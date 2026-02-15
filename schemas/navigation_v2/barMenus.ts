import buildSlug from 'utils/buildUrl'

type ParentType = {
  hasSubMenus: boolean
  hasSecondarySubMenus?: boolean
  pageLinkType: string
  siteOptions: string
  outsourcingSlug?: string
  corporateSlug?: string
  consultingSlug?: string
  page: string
}
const outsourcing_insights_subMenus = {
  name: 'outsourcing_insights_subMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.outsourcingSlug !== buildSlug({ page: 'outsourcing_insights' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Some of our customers',
                value: buildSlug({
                  page: 'outsourcing_insights',
                  params: { slug: 'some_of_our_customers' },
                }),
              },
              {
                title: 'Customer Stories',
                value: buildSlug({
                  page: 'outsourcing_insights',
                  params: { slug: 'customer_stories' },
                }),
              },
              {
                title: 'Webinars',
                value: buildSlug({
                  page: 'outsourcing_insights',
                  params: { slug: 'webinars' },
                }),
              },
              {
                title: 'Blogs',
                value: buildSlug({
                  page: 'outsourcing_insights',
                  params: { slug: 'blog' },
                }),
              },
            ],
          },
        },
      ],
    },
  ],
}

const consulting_insights_subMenus = {
  name: 'consulting_insights_subMenus',
  title: 'Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.consultingSlug !== buildSlug({ page: 'consulting_insights' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Some of our customers',
                value: buildSlug({
                  page: 'consulting_insights',
                  params: { slug: 'some_of_our_customers' },
                }),
              },
              {
                title: 'Customer Stories',
                value: buildSlug({
                  page: 'consulting_insights',
                  params: { slug: 'customer_stories' },
                }),
              },
              {
                title: 'Webinars',
                value: buildSlug({
                  page: 'consulting_insights',
                  params: { slug: 'webinars' },
                }),
              },
              {
                title: 'Blogs',
                value: buildSlug({
                  page: 'consulting_insights',
                  params: { slug: 'blog' },
                }),
              },
            ],
          },
        },
      ],
    },
  ],
}
const shareholder_center_subMenus = {
  name: 'shareholder_center_subMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.page !==
      buildSlug({
        page: 'investors',
        params: { slug: 'shareholder_center' },
      }) || !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Primary Insiders',
                value: 'primary_insiders',
              },
              {
                title: 'General Meetings',
                value: buildSlug({
                  page: 'shareholder_center',
                  params: { slug: 'general-meetings' },
                }),
              },
              {
                title: 'Dividends',
                value: buildSlug({
                  page: 'shareholder_center',
                  params: { slug: 'dividends' },
                }),
              },
              {
                title: 'Analyst Coverage',
                value: buildSlug({
                  page: 'shareholder_center',
                  params: { slug: 'analyst_coverage' },
                }),
              },
              {
                title: 'Share Register and Advisors',
                value: buildSlug({
                  page: 'shareholder_center',
                  params: {
                    slug: 'share_registrar_and_advisors',
                  },
                }),
              },
            ],
          },
        },
        {
          name: 'externalUrl',
          title: 'External URL',
          type: 'url',
          hidden: ({ parent }: { parent: ParentType }) => parent?.page !== 'primary_insiders',
        },
      ],
    },
  ],
}

const corporate_governance_subMenus = {
  name: 'corporate_governance_subMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.page !==
      buildSlug({
        page: 'investors',
        params: { slug: 'corporate-governance' },
      }) || !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Management Team',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: { slug: 'management-team' },
                }),
              },
              {
                title: 'Board of Directors',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: { slug: 'board-of-directors' },
                }),
              },
              {
                title: 'Corporate Governance Policy',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: {
                    slug: 'corporate-governance-policy',
                  },
                }),
              },
              {
                title: 'Investor Relation Policy',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: {
                    slug: 'investor-relation-policy',
                  },
                }),
              },
              {
                title: 'Nomination Committee',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: { slug: 'nomination-committee' },
                }),
              },
              {
                title: 'Articles and Association',
                value: buildSlug({
                  page: 'corporateGovernance',
                  params: {
                    slug: 'articles-and-associations',
                  },
                }),
              },
            ],
          },
        },
      ],
    },
  ],
}

const share_information_subMenus = {
  name: 'share_information_subMenus',
  title: 'Sub Menus',
  type: 'array',
  validation: (Rule: any) => Rule.unique(),
  hidden: ({ parent }: { parent: ParentType }) =>
    parent.hasSubMenus ||
    parent?.page !==
      buildSlug({
        page: 'investors',
        params: { slug: 'share_information' },
      }) ||
    !parent?.hasSecondarySubMenus,
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Share Price & Information',
                value: 'share_price_information',
              },
              {
                title: 'Board and management shareholdings',
                value: buildSlug({
                  page: 'share_information',
                  params: {
                    slug: 'board-management-shareholdings',
                  },
                }),
              },
              {
                title: 'Major shareholders',
                value: buildSlug({
                  page: 'share_information',
                  params: { slug: 'major-shareholders' },
                }),
              },
              {
                title: 'Debt Financing',
                value: buildSlug({
                  page: 'share_information',
                  params: { slug: 'debt-financing' },
                }),
              },
            ],
          },
        },
        {
          name: 'externalUrl',
          title: 'External URL',
          type: 'url',
          hidden: ({ parent }: { parent: ParentType }) =>
            parent?.page !== 'share_price_information',
        },
      ],
    },
  ],
}
const investors_subMenus = {
  name: 'investors_subMenus',
  title: 'Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.corporateSlug !== buildSlug({ page: 'investors' }) || !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'string',
          options: {
            list: [
              {
                title: 'Share Information',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'share_information' },
                }),
              },
              {
                title: 'Shareholder Center',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'shareholder_center' },
                }),
              },
              {
                title: 'Reports & Presentations',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'reports-presentations' },
                }),
              },
              {
                title: 'Historical Financial Information',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'download-files' },
                }),
              },
              {
                title: 'Financial Calendar',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'financial-calendar' },
                }),
              },

              {
                title: 'Corporate Governance',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'corporate-governance' },
                }),
              },
              {
                title: 'Company Announcements',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'company-announcements' },
                }),
              },
              {
                title: 'IR Contact',
                value: buildSlug({
                  page: 'investors',
                  params: { slug: 'ir-contact' },
                }),
              },
            ],
          },
        },
        share_information_subMenus,
        shareholder_center_subMenus,
        corporate_governance_subMenus,
      ],
    },
  ],
}

const hr_payroll_solutions_subMenus = {
  name: 'hr_payroll_solutions_submenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.outsourcingSlug !== buildSlug({ page: 'hr_&_payroll_solutions' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'reference',
          to: [{ type: 'productGroupV2' }],
          options: {
            filter: ({ document }: { document: any }) => {
              return {
                filter:
                  '_type == "productGroupV2" && references(*[_type == "productCategoryV2" && name == "HR & Payroll Solutions"][0]._id)',
              }
            },
          },
        },
      ],
    },
  ],
}

const sustainability_subMenus = {
  name: 'sustainability_subMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.corporateSlug !== buildSlug({ page: 'sustainability' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'reference',
          to: [{ type: 'sustainabilityModule' }],
        },
      ],
    },
  ],
}

const hr_payroll_services_subMenus = {
  name: 'hr_payroll_services_secondarySubMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.outsourcingSlug !== buildSlug({ page: 'hr_&_payroll_services' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'secondarySubMenus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'reference',
          to: [{ type: 'productGroupV2' }],
          options: {
            filter: ({ document }: { document: any }) => {
              return {
                filter:
                  '_type == "productGroupV2" && references(*[_type == "productCategoryV2" && name == "HR & Payroll Services"][0]._id)',
              }
            },
          },
        },
      ],
    },
  ],
}

const sap_products_services_subMenus = {
  name: 'sap_products_services_subMenus',
  title: 'Sub Menus',
  type: 'array',
  hidden: ({ parent }: { parent: ParentType }) =>
    parent?.consultingSlug !== buildSlug({ page: 'sap_products_&_services' }) ||
    !parent?.hasSecondarySubMenus,
  validation: (Rule: any) => Rule.unique(),
  of: [
    {
      name: 'Sub Menus',
      title: 'Sub Menus',
      type: 'object',
      fields: [
        {
          name: 'title',
          title: 'Title',
          type: 'string',
        },
        {
          name: 'isHighlighted',
          title: 'Highlight',
          type: 'boolean',
        },
        {
          name: 'page',
          title: 'Page',
          type: 'reference',
          to: [{ type: 'productGroupV2' }],
          options: {
            filter: ({ document }: { document: any }) => {
              return {
                filter:
                  '_type == "productGroupV2" && references(*[_type == "productCategoryV2" && name == "SAP Products & Services"][0]._id)',
              }
            },
          },
        },
      ],
    },
  ],
}

export {
  consulting_insights_subMenus,
  hr_payroll_services_subMenus,
  hr_payroll_solutions_subMenus,
  investors_subMenus,
  outsourcing_insights_subMenus,
  sap_products_services_subMenus,
  sustainability_subMenus,
}
