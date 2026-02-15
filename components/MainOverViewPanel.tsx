import type { PortableTextBlock } from '@portabletext/types'
import React from 'react'

import { Wysiwyg } from '.'

interface MainOverViewPanelProps {
  topTitle?: string
  panelItems?: {
    title: string
    content: PortableTextBlock
  }[]
}

const MainOverViewPanel: React.FC<MainOverViewPanelProps> = ({ topTitle, panelItems = [] }) => {
  const styles = {
    title:
      'mobile_TitleMedium_Semibold desktop:title_medium_bold text-dark_blue mb-[30px] desktop:mb-[60px] text-center',
    panelContainer: 'grid grid-cols-1 laptop:grid-cols-2 gap-[40px]',
    panelItemContainer: 'p-[20px] border rounded-lg shadow-md',
    panelTitle:
      'mobile_TitleMedium_Semibold desktop:title_medium_bold border-b-2 pb-[32px] border-light_blue',
    emptyMessage: 'text-center text-gray-500',
  }

  return (
    <>
      {topTitle && <h3 className={styles.title}>{topTitle}</h3>}
      <div className={styles.panelContainer}>
        {panelItems.length > 0 ? (
          panelItems.map((panelItem, index) => (
            <div key={index} className={styles.panelItemContainer}>
              <h4 className={styles.panelTitle}>{panelItem.title}</h4>
              <Wysiwyg content={panelItem.content as any} />
            </div>
          ))
        ) : (
          <p className={styles.emptyMessage}>No overview available</p>
        )}
      </div>
    </>
  )
}

export default MainOverViewPanel
