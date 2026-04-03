

const products = [
  {
    id: 1,
    price: 10.3,
    title: "T-shirts with multiple colors, for men",
    image: "/image/cloth/1.jpg",
  },
  {
    id: 2,
    price: 10.3,
    title: "Jeans shorts for men blue color",
    image: "/image/cloth/2.jpg",
  },
  {
    id: 3,
    price: 12.5,
    title: "Brown winter coat medium size",
    image: "/image/cloth/3.jpg",
  },
  {
    id: 4,
    price: 34.0,
    title: "Jeans bag for travel for men",
    image: "/image/cloth/4.jpg",
  },
  {
    id: 5,
    price: 99.0,
    title: "Leather wallet",
    image: "/image/cloth/5.jpg",
  },
  {
    id: 6,
    price: 9.99,
    title: "Canon camera black, 100x zoom",
    image: "/image/cloth/6.jpg",
  },
  {
    id: 7,
    price: 8.99,
    title: "Headset for gaming with mic",
    image: "/image/cloth/7.jpg",
  },
  {
    id: 8,
    price: 10.3,
    title: "Smartwatch silver color modern",
    image: "/image/cloth/3.jpg",
  },
  {
    id: 9,
    price: 10.3,
    title: "Blue wallet for men leather material",
    image: "/image/cloth/2.jpg",
  },
  {
    id: 10,
    price: 80.95,
    title: "Jeans bag for travel for men",
    image: "/image/cloth/1.jpg",
  },
];

export default function SectionRecommend() {
  return (
    <section className="w-full bg-slate-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        {/* Heading (top-left) */}
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Recommended items
        </h2>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {products.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200"
            >
              <div className="flex h-32 w-full items-center justify-center">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-3 text-sm font-semibold text-slate-900">
                ${p.price.toFixed(2)}
              </p>

              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                {p.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}