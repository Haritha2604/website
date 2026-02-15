import buildSlug from 'utils/buildUrl'

const pageUrlsList = [
  {
    title: 'Company Overview',
    value: buildSlug({
      page: 'company_overview',
    }),
  },
  {
    title: 'Distribution & Products',
    value: buildSlug({
      page: 'distribution_products',
    }),
  },
  {
    title: 'Why Invest in Zalaris',
    value: buildSlug({
      page: 'why-invest-in-zalaris',
    }),
  },
  {
    title: 'News',
    value: buildSlug({
      page: 'news',
    }),
  },
  {
    title: 'Corporate Sponsorship',
    value: buildSlug({
      page: 'corporate_sponsorships',
    }),
  },
  {
    title: 'Alliances Partners',
    value: buildSlug({
      page: 'alliance_partners',
    }),
  },
  {
    title: 'Code of Conduct',
    value: buildSlug({
      page: 'our_policies',
      params: { slug: 'code-of-conduct' },
    }),
  },
  {
    title: 'Whistleblowing Channel',
    value: buildSlug({
      page: 'corporateGovernance',
      params: { slug: 'whistleblowing-channel' },
    }),
  },
  {
    title: 'Investors Overview',
    value: buildSlug({
      page: 'investors',
    }),
  },
  {
    title: 'Office Australia',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'australia' },
    }),
  },
  {
    title: 'Office Baltic',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'baltics' },
    }),
  },
  {
    title: 'Office Czechia',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'czechia' },
    }),
  },
  {
    title: 'Office Denmark',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'denmark' },
    }),
  },
  {
    title: 'Office Finland',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'finland' },
    }),
  },
  {
    title: 'Office France',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'france' },
    }),
  },
  {
    title: 'Office Germany',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'germany' },
    }),
  },
  {
    title: 'Office India',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'india' },
    }),
  },
  {
    title: 'Office Ireland',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'ireland' },
    }),
  },
  {
    title: 'Office Norway',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'norway' },
    }),
  },
  {
    title: 'Office Poland',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'poland' },
    }),
  },
  {
    title: 'Office Spain',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'spain' },
    }),
  },
  {
    title: 'Office Switzerland',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'switzerland' },
    }),
  },
  {
    title: 'Office Sweden',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'sweden' },
    }),
  },
  {
    title: 'Office Uk',
    value: buildSlug({
      page: 'locations',
      params: { slug: 'uk' },
    }),
  },
  {
    title: 'Managed Services - Our Customers',
    value: 'managed-services/customers/our-customers',
  },
  {
    title: 'Managed Services - Customer Stories',
    value: 'managed-services/customers/customer-stories',
  },
  {
    title: 'Managed Services - Events & Webinars',
    value: 'managed-services/resources/events-webinars',
  },
  {
    title: 'Managed Services - Blog',
    value: 'managed-services/resources/blog',
  },
  {
    title: 'Managed Services - Resources Customer Stories',
    value: 'managed-services/resources/customer-stories',
  },
  {
    title: 'Managed Services - Resource Library',
    value: 'managed-services/resources/resource-library',
  },
  {
    title: 'Consulting - Events & Webinars',
    value: 'consulting/resources/events-webinars',
  },

  {
    title: 'Consulting - Our Customers',
    value: 'consulting/customers/our-customers',
  },
  {
    title: 'Consulting - Customer Stories',
    value: 'consulting/customers/customer-stories',
  },
  {
    title: 'Consulting - Events & Webinars',
    value: 'consulting/resources/events-webinars',
  },
  {
    title: 'Consulting - Blog',
    value: 'consulting/resources/blog',
  },
  {
    title: 'Consulting - Resources Customer Stories',
    value: 'consulting/resources/customer-stories',
  },
  {
    title: 'Consulting - Resource Library',
    value: 'consulting/resources/resource-library',
  },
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
      params: { slug: 'analyst-coverage' },
    }),
  },
  {
    title: 'Share Registrar and Advisors',
    value: buildSlug({
      page: 'shareholder_center',
      params: {
        slug: 'share-registrar-and-advisors',
      },
    }),
  },
  {
    title: 'Sustainability Overview',
    value: buildSlug({
      page: 'sustainability',
    }),
  },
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
      params: { slug: 'corporate_governance' },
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
]

export default pageUrlsList
