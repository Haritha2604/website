import { defineField } from '@sanity/types'
import camelCaseToNormal from 'utils/camelCaseToNormal'
export default function Image(name: string = 'image') {
  return defineField({
    name: name,
    title: camelCaseToNormal(name),
    type: 'image',
    description: `For all big landscape images
                        minimum 2000(w) x h
                        maximum 2500(w) x h

                        For all portraits
                        minimum 1000(x) x h
                        Maximum 1200(w) x h

                        For square and smaller landscape images
                        Minimum 1200(w) x h
                        maximum 1500(w) x h`,
    options: {
      hotspot: true,
      aiAssist: {
        imageInstructionField: 'imagePrompt',
      },
    },
    fields: [
      {
        name: 'alt',
        type: 'string',
        title: 'Alternative text',
        description: 'Important for SEO and accessibility.',
      },
      {
        type: 'text',
        name: 'imagePrompt',
        title: 'Image prompt',
        rows: 2,
      },
    ],
  })
}
