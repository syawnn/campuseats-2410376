import { expect, it } from 'vitest'
import { validateCheckout } from '../validation.js'

const order = { name: 'Aisyah', mahallah: 'Aminah', pickupTime: '12:30' }

it.each(['07:00', '12:30', '22:00'])('accepts pickup at %s', pickupTime => {
  expect(validateCheckout({ ...order, pickupTime })).toEqual({})
})

it('reports every missing field together', () => {
  const errors = validateCheckout({ name: '', mahallah: '', pickupTime: '' })
  expect(Object.keys(errors)).toEqual(['name', 'mahallah', 'pickupTime'])
})

it.each(['06:59', '22:01', '23:15'])('rejects pickup at %s', pickupTime => {
  expect(validateCheckout({ ...order, pickupTime }).pickupTime).toMatch(/between/)
})
