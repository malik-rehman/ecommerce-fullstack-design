/**
 * Filter products using the payload from FiltersSidebar onApply()
 */
export function filterProducts(products, filters) {
  if (!filters) return products;

  const {
    category,
    brands = [],
    features = [],
    price = {},
    condition = "Any",
    ratings = [],
  } = filters;

  const minP = Number(price.min) || 0;
  const maxP = Number(price.max) || Infinity;

  return products.filter((p) => {
    // Category (sidebar uses same labels as product.category)
    if (category && p.category !== category) return false;

    // Brands (if any selected, product must match one)
    if (brands.length > 0 && !brands.includes(p.brand)) return false;

    // Features (if any selected, product must have at least one)
    if (features.length > 0) {
      const has = features.some((f) => p.features?.includes(f));
      if (!has) return false;
    }

    // Price
    if (p.price < minP || p.price > maxP) return false;

    // Condition
    if (condition && condition !== "Any" && p.condition !== condition) return false;

    // Ratings: checked rows mean "this star level or higher" (e.g. 4 = >= 4)
    if (ratings.length > 0) {
      const ok = ratings.some((star) => p.rating >= star);
      if (!ok) return false;
    }

    return true;
  });
}
