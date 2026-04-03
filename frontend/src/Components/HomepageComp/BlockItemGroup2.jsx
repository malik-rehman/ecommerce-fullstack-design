import React from "react";
import bg from "../../assets/image 98.png";

const items = [
  { id: 1, name: "Soft chairs", price: 19, image: "/image/interior/1.jpg" },
  { id: 2, name: "Sofa & chair", price: 14, image: "/image/interior/2.jpg" },
  { id: 3, name: "Kitchen dishes", price: 29, image: "/image/interior/3.jpg" },
  { id: 4, name: "Smart watches", price: 39, image: "/image/interior/4.jpg" },
  { id: 5, name: "Kitchen mixer", price: 100, image: "/image/interior/5.jpg" },
  { id: 6, name: "Blenders", price: 39, image: "/image/interior/6.jpg" },
  { id: 7, name: "Home appliance", price: 19, image: "/image/interior/7.jpg" },
  { id: 8, name: "Coffee maker", price: 10, image: "/image/interior/8.jpg" },
];

export default function BlockItemGroup2() {
  return (
    <div className="flex w-full justify-center bg-slate-100 p-6">
      <section className="w-[80%]  overflow-hidden rounded-xl bg-white shadow-md shadow-slate-200">
        <div className="flex">
          {/* Left banner (slightly smaller) */}
          <div className="relative w-60  shrink-0 bg-slate-50">
            <div
  className="absolute inset-0 bg-cover bg-center opacity-90"
  style={{ backgroundImage: `url(${bg})` }}
/>
           
            <div className="relative z-10 p-5">
              <h3 className="text-lg font-bold leading-snug text-slate-900">
                Consumer <br /> electronics and <br />gadgets
              </h3>

              <button className="mt-4 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50">
                Source now
              </button>
            </div>
          </div>

          {/* Right grid (reduced item width) */}
          <div className="grid flex-1 grid-cols-4 ">
            {items.map((p) => (
              <div
                key={p.id}
                className="flex items-start justify-between gap-2 border-l border-t border-slate-200 p-6"
              >
                <div>
                  <p className="text-[16px] font-medium leading-snug text-slate-900">
                    {p.name}
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-slate-500">
                    From <br />
                    USD {p.price}
                  </p>
                </div>

                <div className="flex h-18 w-18 items-center justify-center">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="max-h-full max-w-full object-contain "
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}