import { defineField } from 'sanity'
import { isUniqueWithinLanguageAt } from './isUnique'

export default function Slug(
  source: string,
  slugify?: (input: string) => string,
  name: string = 'slug',
) {
  return defineField({
    name: name,
    title: name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (char) => char.toUpperCase()),
    type: 'slug',
    options: {
      source: source,
      maxLength: 96,
      slugify: (input: string) => (slugify ? slugify(input) : input),
      // Slug uniqueness will be language-scoped when a 'language' field exists
      isUnique: isUniqueWithinLanguageAt(name),
    },
  })
}
