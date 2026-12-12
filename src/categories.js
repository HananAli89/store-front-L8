// Products are grouped into categories by ID pairs.
// The same rule is used by the Stream Analytics query and the analytics dashboard.
export function categoryOf(productId) {
  if (productId <= 2) return 'Computers'
  if (productId <= 4) return 'TVs'
  if (productId <= 6) return 'Audio'
  if (productId <= 8) return 'Phones & Tablets'
  return 'Gaming'
}
