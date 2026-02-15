const removeSpaceSpecialCharacterAndToCamelCase = (string: string): string => {
  const stringWithoutSpacesAndSpecialChars = string
    .replace(/\s/g, '') // remove spaces
    .replace(/[^a-zA-Z0-9]/g, '') // remove special characters

  // Convert to camelCase
  return (
    stringWithoutSpacesAndSpecialChars.charAt(0).toLowerCase() +
    stringWithoutSpacesAndSpecialChars.slice(1)
  )
}

export default removeSpaceSpecialCharacterAndToCamelCase
