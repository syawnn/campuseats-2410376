import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import MenuItemCard from '../components/MenuItemCard.jsx'

const item = { id: '1', name: 'Nasi Lemak', price: 7.5, available: true }

it('shows the dish and two decimal places', () => {
  render(<MenuItemCard item={item} onAdd={vi.fn()} />)
  expect(screen.getByText(item.name)).toBeInTheDocument()
  expect(screen.getByText('RM 7.50')).toBeInTheDocument()
})

it('passes the selected dish to the cart once', async () => {
  const onAdd = vi.fn()
  render(<MenuItemCard item={item} onAdd={onAdd} />)
  await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
  expect(onAdd).toHaveBeenCalledExactlyOnceWith(item)
})

it('disables sold out dishes', () => {
  render(<MenuItemCard item={{ ...item, available: false }} onAdd={vi.fn()} />)
  expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
})
