import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import { CommonTemplate, ReferenceArrays, SeoGeneral, SidebarMenu, Title } from 'schemas/fields'
export default defineType({
  name: 'corporateGovernance',
  title: 'Corporate Governance',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'boardOfDirectors',
      title: 'Board of Directors',
    },
    {
      name: 'managementTeam',
      title: 'Management Team',
    },
    {
      name: 'investorRelationPolicy',
      title: 'Investor Relation Policy',
      default: true,
    },
    {
      name: 'corporateGovernancePolicy',
      title: 'Corporate Governance Policy',
    },
    {
      name: 'nominationCommittee',
      title: 'Nomination Committee',
    },
    {
      name: 'articlesAndAssociationsForZalarisASA',
      title: 'Articles and Associations',
    },
    {
      name: 'whistleblowingChannel',
      title: 'Whistleblowing Channel',
    },
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
  ],
  fields: [
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
    },
    {
      name: 'boardOfDirectors',
      title: 'Board of Directors',
      type: 'object',
      fields: [Title(), ReferenceArrays('people', 'person'), SeoGeneral()],
      group: 'boardOfDirectors',
    },
    {
      name: 'managementTeam',
      title: 'Management Team',
      type: 'object',
      fields: [
        Title(),
        {
          name: 'teams',
          title: 'Teams',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [Title(), ReferenceArrays('people', 'person')],
              preview: {
                select: {
                  title: 'title',
                },
                prepare(selection) {
                  const { title } = selection
                  return {
                    title: title || 'Untitled Team',
                  }
                },
              },
            },
          ],
        },
        SeoGeneral(),
      ],
      group: 'managementTeam',
    },
    CommonTemplate('investorRelationPolicy', 'investorRelationPolicy'),
    CommonTemplate('corporateGovernancePolicy', 'corporateGovernancePolicy'),
    CommonTemplate('nominationCommittee', 'nominationCommittee'),
    CommonTemplate('articlesAndAssociationsForZalarisASA', 'articlesAndAssociationsForZalarisASA'),
    CommonTemplate('whistleblowingChannel', 'whistleblowingChannel'),
    SidebarMenu(),
  ],
  preview: {
    prepare() {
      const title = 'Corporate Governance'
      return {
        title,
      }
    },
  },
})
