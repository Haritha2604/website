import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'
export default function ReferenceArrays(
  name: string,
  to: any,
  minItems: number = 0,
  maxItems: number | null = null,
  grid: boolean = false,
  readOnly: boolean = false,
  filterGroQ:
    | string
    | null
    | ((ctx: {
        document: any
      }) => string | { filter: string; params?: Record<string, any> }) = null,
  disableNew: boolean = false,
  validation: boolean = true,
) {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'array',

    of: [
      {
        type: 'reference',
        to: { type: to },
        options: {
          disableNew: disableNew,
          filter:
            typeof filterGroQ === 'function'
              ? ({ document }: { document: any }) => {
                  const result = filterGroQ({ document })
                  return typeof result === 'string' ? { filter: result } : result
                }
              : () => ({ filter: filterGroQ || '' }),
        },
      },
    ],
    //readOnly: readOnly,

    options: {
      layout: grid ? 'grid' : 'tags',
    },
    validation: (rule) => {
      if (!validation) return rule

      let validationRule = rule.unique()

      if (minItems > 0) {
        validationRule = validationRule.custom((items) =>
          items && items.length >= minItems ? true : `Minimum ${minItems} items required`,
        )
      }

      if (maxItems !== null) {
        validationRule = validationRule.custom((items) =>
          items && items.length <= maxItems ? true : `Maximum ${maxItems} items allowed`,
        )
      }

      return validationRule
    },
  })
}
