import { defineType } from 'sanity'
import { Description, Image, Language, SeoGeneral } from 'schemas/fields'

export default defineType({
  name: 'alliancesPartners',
  type: 'document',
  title: 'AlliancesPartners',
  fields: [
    Language(),
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    Description(),
    {
      title: 'Partner Array',
      name: 'partnerArray',
      type: 'array',
      of: [
        {
          title: 'Partner Object',
          name: 'partnerObject',
          type: 'object',
          fields: [
            {
              title: 'Title',
              name: 'title',
              type: 'string',
            },
            Description(),
            Image('image'),
          ],
        },
      ],
    },
    SeoGeneral(),
  ],
  preview: {
    select: {
      locale: 'language',
    },
    prepare({ locale }) {
      const localeNames: Record<string, string> = {
        en: 'English',
        de: 'German',
        pl: 'Polish',
      }
      const lang = localeNames[locale || ''] || locale || 'English'
      return {
        title: `Alliances and Partners (${lang})`,
      }
    },
  },
})
