import { it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router'
import ProtectedRoute from '../components/ProtectedRoute.jsx'
import { useAuth } from '../hooks/useAuth.js'

vi.mock('../hooks/useAuth.js', () => ({ useAuth: vi.fn() }))

it.each([
  [null, 'Login'],
  [{ uid: 'student' }, 'Orders'],
])('routes a visit to /orders for %j to %s', (user, page) => {
  useAuth.mockReturnValue({ user, loading: false })
  render(
    <MemoryRouter initialEntries={['/orders']}>
      <Routes>
        <Route path="/login" element={<p>Login</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/orders" element={<p>Orders</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
  expect(screen.getByText(page)).toBeInTheDocument()
})
