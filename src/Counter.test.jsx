import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter.jsx'

it('starts at zero', () => {
  render(<Counter />)
  expect(screen.getByText('Count: 0')).toBeInTheDocument()
})

it('increments and resets', async () => {
  render(<Counter />)
  await userEvent.click(screen.getByRole('button', { name: '+1' }))
  expect(screen.getByText('Count: 1')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Reset' }))
  expect(screen.getByText('Count: 0')).toBeInTheDocument()
})

it('disables increment at the maximum', async () => {
  render(<Counter max={2} />)
  const plus = screen.getByRole('button', { name: '+1' })
  await userEvent.click(plus)
  await userEvent.click(plus)
  expect(plus).toBeDisabled()
})
