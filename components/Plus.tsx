import React from 'react'

const Plus: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 26 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.0205 1.35352V24.688"
      stroke={props.color}
      strokeWidth="1.5"
      strokeLinecap="round"
    ></path>
    <path
      d="M24.3342 12.6672L0.999705 12.6672"
      stroke={props.color}
      strokeWidth="1.5"
      strokeLinecap="round"
    ></path>
  </svg>
)

export default Plus
