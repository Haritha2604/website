export function getLocaleFromContext(ctx: any): string {
  const { locale } = ctx || {}

  return locale || 'en'
}
