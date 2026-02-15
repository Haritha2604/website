export default function camelCaseToNormal(camelCaseString: string): string {
  const normalString = camelCaseString
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space between lowercase-uppercase transition
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2') // Add space before a new word after consecutive uppercase letters

  return normalString.charAt(0).toUpperCase() + normalString.slice(1)
}
