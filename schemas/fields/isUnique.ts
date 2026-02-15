// Locale-scoped slug uniqueness helper
// Usage: options: { isUnique: isUniqueWithinLanguageAt('path.to.slugField') }
export function isUniqueWithinLanguageAt(fieldPath: string) {
  return async (slugInput: string | { current?: string }, context: any) => {
    const { getClient, document } = context || {}
    const language = (document?.language as string) || ''
    const _type = document?._type || 'whoWeServe'

    // Resolve both draft and published IDs to exclude self
    const id = document?._id as string
    const draftId = id?.startsWith('drafts.') ? id : `drafts.${id}`
    const publishedId = id?.startsWith('drafts.') ? id.replace(/^drafts\./, '') : id

    const client = getClient({ apiVersion: '2023-12-11' })
    const params = {
      type: _type,
      lang: language,
      slug: typeof slugInput === 'string' ? slugInput : slugInput?.current || '',
      draftId,
      publishedId,
    }

    const query = `!defined(*[_type == $type && language == $lang && ${fieldPath}.current == $slug && !(_id in [$draftId, $publishedId])][0]._id)`
    return await client.fetch(query, params)
  }
}
