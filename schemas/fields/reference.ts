import camelCaseToNormal from 'utils/camelCaseToNormal'

export default function Reference(name: string, type: string, filter?: any) {
  return {
    name: name,
    title: camelCaseToNormal(name),
    type: 'reference',
    to: [{ type: type }],
    options: {
      disableNew: true,
      ...(filter && { filter }),
    },
  }
}
