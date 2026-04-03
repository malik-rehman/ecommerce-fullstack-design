// SectionSale.jsx
import React, { useEffect, useState } from "react";

const deals = [
  {
    id: 1,
    title: "Smart watches",
    discount: "-25%",
    image: "/image/tech/9.png",
  },
  {
    id: 2,
    title: "Laptops",
    discount: "-15%",
    image: "/image/tech/3.png",
  },
  {
    id: 3,
    title: "GoPro cameras",
    discount: "-40%",
    image: "/image/tech/8.png",
  },
  {
    id: 4,
    title: "Headphones",
    discount: "-25%",
    image: "/image/tech/2.png",
  },
  {
    id: 5,
    title: "Canon camreras",
    discount: "-25%",
    image: "/image/tech/9.png",
  },
];

function getTimeLeft(targetDate) {
  const diff = targetDate - new Date();
  const totalSec = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSec / (60 * 60 * 24));
  const hours = Math.floor((totalSec / (60 * 60)) % 24);
  const mins = Math.floor((totalSec / 60) % 60);
  const secs = totalSec % 60;
  return { days, hours, mins, secs };
}

const SectionSale = () => {
  const [timeLeft, setTimeLeft] = useState(
    getTimeLeft(new Date(Date.now() + 1 * 24 * 60 * 60 * 1000))
  );

  useEffect(() => {
    const target = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const { days, hours, mins, secs } = timeLeft;
  const pad = (v) => v.toString().padStart(2, "0");

  return (
    <div className="bg-slate-100 flex justify-center  items-center p-[1vw] w-full">

    <div className="flex bg-white justify-center items-center overflow-hidden rounded-lg  shadow-md shadow-slate-200 border border-slate-300">
      {/* Left side */}
      <div className="flex w-full flex-col  px-5">
        <h3 className="text-lg font-semibold text-slate-900">Deals and offers</h3>
        <p className="mt-1 mb-5 text-xs text-slate-500">
          Hygiene equipments
        </p>

        <div className="flex gap-2  ">
          <div className="flex min-w-15 flex-col items-center rounded-md bg-slate-700 px-2.5 py-2 text-slate-50">
            <span className="text-sm font-semibold">{pad(days)}</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-200">
              Days
            </span>
          </div>
          <div className="flex min-w-15 flex-col items-center rounded-md bg-slate-700 px-2.5 py-2 text-slate-50">
            <span className="text-sm font-semibold">{pad(hours)}</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-200">
              Hour
            </span>
          </div>
          <div className="flex min-w-15 flex-col items-center rounded-md bg-slate-700 px-2.5 py-2 text-slate-50">
            <span className="text-sm font-semibold">{pad(mins)}</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-200">
              Min
            </span>
          </div>
          <div className="flex min-w-15 flex-col items-center rounded-md bg-slate-700 px-2.5 py-2 text-slate-50">
            <span className="text-sm font-semibold">{pad(secs)}</span>
            <span className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-200">
              Sec
            </span>
          </div>
        </div>
      </div>

      {/* Right side – product cards */}
      <div className="flex w-full  bg-white">
        {deals.map((item) => (
          <div
            key={item.id}
            className="flex flex-1 flex-col items-center gap-2 border-l   border-slate-400 px-3.5 py-4  text-center"
          >
            <div className="flex h-25 w-35 items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="text-xs font-medium text-slate-900">
              {item.title}
            </p>
            <div className="mt-0.5 rounded-full bg-rose-100 px-3 py-0.5 text-[11px] font-medium text-rose-500">
              {item.discount}
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>

  );
};

export default SectionSale;






