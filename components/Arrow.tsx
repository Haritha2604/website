import React from 'react'

const Arrow: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="11"
    viewBox="0 0 22 11"
    fill="none"
    {...props}
  >
    <path
      d="M14.4593 1L20 5.4M20 5.4L14.4593 9.8M20 5.4L1 5.4"
      stroke={props.color || '#fff'}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

export default Arrow
