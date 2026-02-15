import Avatar from 'components/Avatar'
import type { Department } from 'lib/types'
import React from 'react'

export default function Department(props: Department) {
  const { name, people } = props

  return (
    <div className="sm:mx-0 mb-8 laptop:mb-16">
      <h3 className="mb-12 text-center text-3xl underline">{name}</h3>
      <div className="mb-6 text-lg">
        {people.map((person, index) => {
          return (
            <React.Fragment key={index}>
              <div className="mb-6 block">
                <Avatar {...person} />
              </div>
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}
