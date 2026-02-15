const getDomainMap = () => {
  if (process.env.VERCEL_TARGET_ENV === 'staging') {
    return {
      en: 'testingzalaris.com',
      de: 'testingzalaris.de',
      pl: 'testingzalaris.pl',
    }
  }
  if (process.env.VERCEL_TARGET_ENV === 'production') {
    return {
      en: 'zalaris.com',
      de: 'zalaris.de',
      pl: 'zalaris.pl',
    }
  }
  // Staging: return undefined to use path-based routing
  return undefined
}

export const LOCALES = ['en', 'de', 'pl']
export const DOMAIN_MAP = getDomainMap()
export const IS_PATH_BASED = DOMAIN_MAP === undefined
