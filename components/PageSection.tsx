import Hero from 'components/Hero'
import type { Section } from 'lib/types'
import React from 'react'

import Department from './Department'

export default function PageSection(props: Section) {
  const { _type, departments } = props

  return (
    <div className="sm:mx-0 mb-8 laptop:mb-16">
      {_type === 'hero' && <Hero {...props} />}
      {_type === 'departments' && (
        <div className="mb-6 text-lg">
          {departments &&
            departments.map((department, index) => {
              return <Department key={index} {...department} />
            })}
        </div>
      )}
    </div>
  )
}
