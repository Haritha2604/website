export default function buildSlug(page: { _type: string; slug: string }): string {
  switch (page._type) {
    case 'page':
      return '/pages/' + page.slug
    case 'post':
      return '/posts/' + page.slug
    case 'location':
      return '' + page.slug
    case 'productCategory':
      return '/' + page.slug
    case 'productOverview':
      return '/' + page.slug
    default:
      return ''
  }
}
