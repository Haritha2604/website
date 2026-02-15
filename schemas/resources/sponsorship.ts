import { RobotIcon } from '@sanity/icons'
import { defineType } from 'sanity'
import CtaPanel from 'schemas/fields/ctaPanel'
import { Description, Language, Name, ReferenceArrays, Seo, Slug } from '../fields'

export default defineType({
  name: 'sponsorship',
  title: 'Sponsorship',
  icon: RobotIcon,
  type: 'document',
  groups: [
    {
      name: 'seo',
      title: 'SEO',
    },
  ],
  fields: [
    Language(),
    Name(),
    Slug('name', (input: string) => input.toLowerCase().replace(/ /g, '-')),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      options: {
        isHighlighted: true,
      },
    },
    Description(),
    ReferenceArrays('sponsors', 'sponsor'),
    CtaPanel(),
    Seo(),
  ],
  preview: {
    select: {
      title: 'name',
      logo: 'logo',
      locale: 'language',
    },
    prepare({ title, logo, locale }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return {
        title: `${title} (${lang})`,
        media: logo,
      }
    },
  },
})
