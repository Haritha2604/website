import { AccessDeniedIcon, ActivityIcon, AddCircleIcon, AddIcon } from '@sanity/icons'
import React, { useState } from 'react'
import { set } from 'sanity'

export default function SelectIcon(props: any) {
  const { onChange, value = '' } = props
  const [selectedIcon, setSelectedIcon] = useState(null)

  const iconOptions = [
    { label: 'Access Denied', value: <AccessDeniedIcon /> },
    { label: 'Activity', value: <ActivityIcon /> },
    { label: 'Add Circle', value: <AddCircleIcon /> },
    { label: 'Add', value: <AddIcon /> },
  ]

  const handleIconChange: React.ChangeEventHandler<HTMLSelectElement> = (event) => {
    const selectedValue = event.target.value
    onChange(set(selectedValue))
  }

  return (
    <div>
      <label className="px-6 py-4" htmlFor="iconDropdown">
        Select an Icon: {value}{' '}
      </label>
      <select className="border-spacing-1 px-6 py-2" id="iconDropdown" onChange={handleIconChange}>
        <option value="" disabled>
          Select an icon
        </option>
        {iconOptions.map((option) => (
          <option key={option.value.props.name} value={option.value.props.name}>
            {option.label}
          </option>
        ))}
      </select>
      <div>{selectedIcon && <div></div>}</div>
    </div>
  )
}
