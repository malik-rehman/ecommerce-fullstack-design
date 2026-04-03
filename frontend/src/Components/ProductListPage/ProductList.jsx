import React, { useState } from "react";

function StarRow({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="text-sm">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? "text-amber-400" : "text-slate-300"}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function ProductList({ products }) {
  const [wishlist, setWishlist] = useState({});

  const toggleWish = (id) => {
    setWishlist((s) => ({ ...s, [id]: !s[id] }));
  };

  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
        No products match your filters. Try changing category, brands, or price.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {products.map((p) => (
        <article
          key={p.id}
          className="flex gap-4 rounded-lg border border-slate-900 bg-white p-4 shadow-sm"
        >
          <div className="relative shrink-0">
            <div className="flex h-36 w-36 items-center justify-center overflow-hidden bg-white sm:h-40 sm:w-40">
              <img
                src={p.image}
                alt={p.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
              <button
                type="button"
                aria-label="Wishlist"
                onClick={() => toggleWish(p.id)}
                className="shrink-0 rounded border border-slate-300 px-2 py-1 text-slate-600 hover:bg-slate-50"
              >
                {wishlist[p.id] ? "♥" : "♡"}
              </button>
            </div>

            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-lg font-bold text-slate-900">
                ${p.price.toFixed(2)}
              </span>
              {p.oldPrice != null && (
                <span className="text-sm text-slate-400 line-through">
                  ${Number(p.oldPrice).toFixed(2)}
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
              <StarRow rating={p.rating} />
              <span className="font-medium text-amber-700">{p.rating.toFixed(1)}</span>
              <span className="text-slate-500">{p.orders} orders</span>
              {p.freeShipping && (
                <span className="font-medium text-emerald-600">Free Shipping</span>
              )}
            </div>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
              {p.description}
            </p>

            <a
              href="#"
              className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              View details
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
