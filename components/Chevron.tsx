import React from 'react'

const Chevron: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="9"
    height="14"
    viewBox="0 0 9 14"
    fill="none"
    {...props}
  >
    <path
      d="M1 13L7.19251 7L1 1"
      stroke={props.color || '#fff'}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default Chevron
