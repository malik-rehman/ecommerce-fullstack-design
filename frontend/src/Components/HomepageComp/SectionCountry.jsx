import React from "react";

const regions = [
  { id: 1, country: "Arabic Emirates", site: "shopname.ae", flag: <img src="/image/flags/icon.png" alt="" /> },
  { id: 2, country: "Australia", site: "shopname.ae", flag: <img src="/image/flags/icon-4.png" alt="" /> },
  { id: 3, country: "United States", site: "shopname.ae", flag: <img src="/image/flags/icon-2.png" alt="" /> },
  { id: 4, country: "Russia", site: "shopname.ru", flag: <img src="/image/flags/icon-6.png" alt="" /> },
  { id: 5, country: "Italy", site: "shopname.it", flag:<img src="/image/flags/icon-8.png" alt="" /> },
  { id: 6, country: "Denmark", site: "shopname.com.dk", flag: <img src="/image/flags/icon-1.png" alt="" /> },
  { id: 7, country: "France", site: "shopname.com.fr", flag: <img src="/image/flags/icon-6.png" alt="" /> },
  { id: 8, country: "Arabic Emirates", site: "shopname.ae", flag: <img src="/image/flags/icon-7.png" alt="" /> },
  { id: 9, country: "China", site: "shopname.ae", flag:<img src="/image/flags/icon-7.png" alt="" /> },
  { id: 10, country: "Great Britain", site: "shopname.co.uk", flag: <img src="/image/flags/icon-9.png" alt="" /> },
];

export default function SectionCountry() {
  return (
    <section className="w-full bg-slate-100">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Suppliers by region
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {regions.map((r) => (
            <div key={r.id} className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 ring-1 ring-slate-200">
                <span className="text-xl">{r.flag}</span>
              </div>

              <div>
                <p className="text-sm font-medium text-slate-900">{r.country}</p>
                <p className="text-xs text-slate-500">{r.site}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}