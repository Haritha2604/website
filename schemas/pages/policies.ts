import { defineType } from 'sanity'
import { Language } from '../fields'
import GeneralArticle from 'schemas/templates/generalArticle'
import { Name, ReadonlySlug, SidebarMenu } from '../fields'

export default defineType({
  name: 'policies',
  title: 'policies',
  type: 'document',
  groups: [
    {
      name: 'primaryInsiders',
      title: 'Primary Insiders',
      default: true,
    },
    {
      name: 'privacyPolicy',
      title: 'Privacy Policy',
    },
    {
      name: 'informationSecurityPolicy',
      title: 'Information Security Policy',
    },
    {
      name: 'qualityPolicy',
      title: 'Quality Policy',
    },
    {
      name: 'codeOfConduct',
      title: 'Code of Conduct',
    },
    {
      name: 'theNorwegianTransparencyAct',
      title: 'The Norwegian Transparency Act',
    },
    {
      name: 'sidebarMenu',
      title: 'Sidebar Menu',
    },
  ],
  fields: [
    Language(),
    Name(),
    ReadonlySlug('slug'),
    GeneralArticle('privacyPolicy', 'privacyPolicy'),
    GeneralArticle('informationSecurityPolicy', 'informationSecurityPolicy'),
    GeneralArticle('qualityPolicy', 'qualityPolicy'),
    GeneralArticle('codeOfConduct', 'codeOfConduct'),
    GeneralArticle('theNorwegianTransparencyAct', 'theNorwegianTransparencyAct'),

    SidebarMenu(),
  ],

  preview: {
    select: { locale: 'language' },
    prepare({ locale }: { locale?: string }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return { title: `Policies (${lang})` }
    },
  },
})
