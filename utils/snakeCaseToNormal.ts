const snakeCaseToNormal = (str: string) => {
  if (!str) return ''
  const normalString = str.replace(/_/g, ' ')
  return normalString.charAt(0).toUpperCase() + normalString.slice(1)
}

export default snakeCaseToNormal
