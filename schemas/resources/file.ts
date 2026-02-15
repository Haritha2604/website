import { defineField } from 'sanity'
import camelCaseToNormal from 'utils/camelCaseToNormal'

export default function fileType(name: string) {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'file',
    options: {
      accept: 'application/pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    },
  })
}
