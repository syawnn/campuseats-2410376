export function filterByDietaryTags(items, selectedTags) {
  return items.filter(item =>
    selectedTags.every(tag => item.tags?.includes(tag))
  )
}
