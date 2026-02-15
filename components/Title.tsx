// Import React from the appropriate package
import React, { ReactNode } from 'react'

// Define the type for the children prop
type Title = {
  children: ReactNode
}

// Define the functional component
const Title: React.FC<Title> = ({ children }) => {
  return <h1 className="title">{children}</h1>
}

export default Title
