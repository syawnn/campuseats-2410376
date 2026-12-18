import { expect, it } from 'vitest'
import { filterByDietaryTags } from '../features.js'

const rice = { name: 'Rice', tags: ['Vegan', 'Halal'] }
const chicken = { name: 'Chicken', tags: ['Halal'] }
const menu = [rice, chicken, { name: 'Tea' }]

it('keeps even untagged items when no filters are selected', () => {
  expect(filterByDietaryTags(menu, [])).toEqual(menu)
})

it('shows all matches for one tag', () => {
  expect(filterByDietaryTags(menu, ['Halal'])).toEqual([rice, chicken])
})

it('requires both tags, even when the first matches several items', () => {
  expect(filterByDietaryTags(menu, ['Halal', 'Vegan'])).toEqual([rice])
})
