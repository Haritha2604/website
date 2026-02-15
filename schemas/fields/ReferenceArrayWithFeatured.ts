import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'

import ReferenceArrays from './referenceArrays'

export default function ReferenceArrayWithFeatured(
  name: string,
  to: string,
  minItems: number = 0,
  maxItems: number | null = null,
  filterGroq:
    | string
    | null
    | ((ctx: {
        document: any
      }) => string | { filter: string; params?: Record<string, any> }) = null,
  disabledNew: boolean = false,
  validation: boolean = false,
) {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'object',
    fields: [
      {
        name: 'featured',
        title: 'Featured',
        type: 'reference',
        to: { type: to },
        options: {
          disableNew: true,
          filter:
            typeof filterGroq === 'function'
              ? ({ document }: { document: any }) => {
                  const result = filterGroq({ document })
                  return typeof result === 'string' ? { filter: result } : result
                }
              : () => ({ filter: filterGroq || '' }),
        },
      },
      ReferenceArrays(
        'items',
        to,
        minItems,
        maxItems,
        false,
        false,
        filterGroq as any,
        disabledNew,
        validation,
      ),
    ],
  })
}
