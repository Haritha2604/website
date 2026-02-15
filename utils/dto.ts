import { Announcement } from 'lib/types'

import { CisionAnnouncement, File, CisionAnnouncementBody } from '../lib/CisionTypes'

export const FileDTO = (cisionFiles: File[]) => {
  return cisionFiles.map((file) => {
    return {
      title: file.Title,
      downloadableUrl: file.Url,
    }
  })
}
