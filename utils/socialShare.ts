export const getSocialShareUrls = (url: string) => {
  const encodedUrl = encodeURIComponent(url)

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
  }
}
