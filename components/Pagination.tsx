import classNames from 'classnames'
import React from 'react'
import { useState } from 'react'
interface PaginationProps {
  noOfPages: number
  activePage: number
  setActivePage: React.Dispatch<React.SetStateAction<number>>
}

const styles = {
  container: 'w-full flex max-laptop:flex-wrap justify-center gap-[12px] laptop:gap-[25px] ',
  page: 'rounded-3xl w-[30px] text-center cursor-pointer',
  active: 'text-orange border-[1px] border-orange drop-shadow-xl ',
}

const Pagination = ({ noOfPages, activePage, setActivePage }: PaginationProps) => {
  const pages = Array.from({ length: noOfPages }, (_, i) => i + 1)

  const onPageChange = (page: number) => {
    setActivePage(page)
  }
  return (
    <div className={styles.container}>
      {pages.map((page, index) => (
        <p
          key={index}
          className={classNames(styles.page, {
            [styles.active]: page === activePage,
          })}
          onClick={() => onPageChange(page)}
          style={{ cursor: 'pointer' }}
        >
          {page}
        </p>
      ))}
    </div>
  )
}

export default Pagination
