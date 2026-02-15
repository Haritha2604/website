import { defineField } from 'sanity'

import PreviewLink from './previewLink'

type PreviewLinkFieldOptions = {
  name?: string
  group?: string
}

export default function PreviewLinkField(
  nameOrOptions: string | PreviewLinkFieldOptions = 'previewLink',
  maybeGroup?: string,
) {
  const name =
    typeof nameOrOptions === 'string' ? nameOrOptions : nameOrOptions?.name || 'previewLink'
  const group = typeof nameOrOptions === 'string' ? maybeGroup : nameOrOptions?.group || maybeGroup

  return defineField({
    name,
    title: 'Preview Link',
    type: 'url',
    readOnly: true,
    group,
    description:
      'Share this to review the draft without Studio access. Regenerates automatically from the slug.',
    components: {
      input: PreviewLink,
    },
  })
}
