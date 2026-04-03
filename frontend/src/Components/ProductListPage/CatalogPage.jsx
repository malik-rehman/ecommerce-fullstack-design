import React, { useCallback, useMemo, useState } from "react";
import Sidebar from "./Sidebar";
import ProductList from "./ProductList";
import PRODUCTS from "./ProductData"
import { filterProducts } from "./FilterProduct";

/**
 * Sidebar + product list: filters update the list in real time.
 */
export default function CatalogPage() {
  const [filters, setFilters] = useState({
    category: null,
    brands: [],
    features: [],
    price: { min: 0, max: 999999 },
    condition: "Any",
    ratings: [],
  });

  const onFiltersChange = useCallback((payload) => {
    setFilters(payload);
  }, []);

  const visible = useMemo(() => filterProducts(PRODUCTS, filters), [filters]);

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-start">
        <Sidebar onFiltersChange={onFiltersChange} />
        <div className="min-w-0 flex-1">
          <p className="mb-3 text-sm text-slate-600">
            Showing <strong>{visible.length}</strong> of {PRODUCTS.length} products
          </p>
          <ProductList products={visible} />
        </div>
      </div>
    </div>
  );
}
