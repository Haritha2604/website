export default function GetCategoryFromString(
  string: string,
): 'service' | 'sap' | 'solution' | 'peoplehub' | 'managed-services' | 'consulting' | null {
  const lowerCaseString = string.toLowerCase()
  switch (true) {
    case lowerCaseString.includes('sap'):
      return 'sap'
    case lowerCaseString.includes('service'):
      return 'service'
    case lowerCaseString.includes('solution'):
      return 'solution'
    case lowerCaseString.includes('peoplehub'):
      return 'peoplehub'
    case lowerCaseString.includes('managed-services'):
      return 'managed-services'
    case lowerCaseString.includes('consulting'):
      return 'consulting'
    default:
      return null
  }
}
