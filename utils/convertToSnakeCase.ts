const convertToSnakeCase = (str: string) => {
  if (isSnakeCase(str)) return str

  return (
    str
      // Remove or replace problematic characters
      .replace(/[%&()]/g, '') // Remove %, &, (, )
      .replace(/[^\w\s-]/g, '') // Remove all special characters except letters, numbers, spaces, and hyphens
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
      .replace(/^-|-$/g, '') // Remove leading and trailing hyphens
      .toLowerCase()
  )
}

function isSnakeCase(str: string) {
  return /^[a-z0-9_-]+$/.test(str)
}

export default convertToSnakeCase
