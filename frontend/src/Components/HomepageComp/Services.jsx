import React from "react";

const services = [
  {
    id: 1,
    title: "Source from\nIndustry Hubs",
    image: "/image/services/Mask group.png",
    icon: "🔍",
  },
  {
    id: 2,
    title: "Customize Your\nProducts",
    image: "/image/services/Mask group 1.png",
    icon: "📄",
  },
  {
    id: 3,
    title: "Fast, reliable shipping\nby ocean or air",
    image: "/image/services/Mask group 2.png",
    icon: "✈️",
  },
  {
    id: 4,
    title: "Product monitoring\nand inspection",
    image: "/image/services/Mask group 3.png",
    icon: "🛡️",
  },
];

export default function Services() {
  return (
    <section className="w-full bg-slate-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <h2 className="mb-4 text-lg font-bold text-slate-900">
          Our extra services
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.id}
              className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200"
            >
              <div className="relative h-28 w-full">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover"
                />

                {/* icon bubble */}
                <div className="absolute -bottom-5 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 ring-1 ring-slate-200">
                  <span className="text-lg leading-none">{s.icon}</span>
                </div>
              </div>

              <div className="p-4 pt-7">
                <p className="whitespace-pre-line text-sm font-medium text-slate-900">
                  {s.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}