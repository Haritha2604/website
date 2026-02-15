import React from 'react'
import { vi } from 'vitest'

import { render, screen, fireEvent } from '@testing-library/react'

import '@testing-library/jest-dom'
import Button from '../../components/Button'
import type { ButtonProps } from '../../lib/types'

// Define reusable props
const buttonProps: ButtonProps = {
  text: 'Click Me',
  variant: 'primary',
  bgColor: 'blue',
  textColor: 'white',
  active: true,
  disabled: false,
  onClick: vi.fn(),
  svgName: 'arrow',
  submit: false,
}

// Separate props for link testing
const linkProps = {
  ...buttonProps,
  link: 'https://www.example.com',
}

describe('Button Component', () => {
  beforeEach(() => {
    vi.clearAllMocks() // Reset the mocks before each test
  })

  test('renders button with text', () => {
    render(<Button {...buttonProps} />)
    const buttonElement = screen.getByText(buttonProps.text)
    expect(buttonElement).toBeInTheDocument()
  })

  test('renders as a link when link prop is provided', () => {
    render(<Button {...linkProps} />)
    const linkElement = screen.getByRole('link')
    expect(linkElement).toHaveAttribute('href', linkProps.link)
  })

  test('handles click event', () => {
    render(<Button {...buttonProps} />)
    const buttonElement = screen.getByText(buttonProps.text)
    fireEvent.click(buttonElement)
    expect(buttonProps.onClick).toHaveBeenCalledTimes(1)
  })

  test('renders button in disabled state and prevents click events', () => {
    render(<Button {...buttonProps} disabled={true} />)
    const buttonElement = screen.getByRole('button')
    fireEvent.click(buttonElement)
    expect(buttonProps.onClick).not.toHaveBeenCalled()
  })
  test('displays arrow icon when svgName is provided', () => {
    render(<Button {...buttonProps} />)
    const arrowElement = screen.getByTestId('arrow-icon')
    expect(arrowElement).toBeInTheDocument()
  })

  test('matches snapshot', () => {
    const { asFragment } = render(<Button {...buttonProps} />)
    expect(asFragment()).toMatchSnapshot()
  })

  test('applies correct classes based on bgColor and textColor props', () => {
    render(<Button {...buttonProps} bgColor="red" textColor="white" />)
    const buttonElement = screen.getByRole('button')
    expect(buttonElement.className).toContain('bg-red')
    expect(buttonElement.className).toContain('text-white')
  })

  test('displays as a submit button when submit prop is true', () => {
    render(<Button {...buttonProps} submit={true} />)
    const buttonElement = screen.getByRole('button', {
      name: buttonProps.text,
    })
    expect(buttonElement).toHaveAttribute('type', 'submit')
  })
})
