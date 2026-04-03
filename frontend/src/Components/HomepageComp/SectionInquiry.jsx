import { useState } from "react";
import mask from "../../assets/Mask group.png";

export default function SectionInquiry() {
  const [form, setForm] = useState({
    item: "",
    details: "",
    qty: "",
    unit: "Pcs",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // do what you want here (API call, toast, etc.)
    console.log("Inquiry:", form);
  };

  return (
    <section className="w-full bg-slate-100">
      <div className="mx-auto w-full max-w-6xl px-[1vw] py-[2vw]">
        <div className="relative overflow-hidden rounded-xl">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${mask})` }}
          />

          {/* Gradient overlay */}
          <div className="absolute bg-linear-to-r from-blue-600/85 via-sky-500/70 to-cyan-400/60" />

          {/* Content */}
          <div className="relative grid gap-6 p-6 md:grid-cols-2  md:p-10">
            {/* Left text */}
            <div className="text-white ">
              <h2 className="max-w-md text-2xl font-bold leading-snug md:text-3xl">
                An easy way to send <br /> requests to all suppliers
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
                Lorem ipsum dolor sit amet, consectetur adipisicing <br /> elit, sed do
                eiusmod tempor incididunt.
              </p>
            </div>

            {/* Form card */}
            <div className="md:flex md:justify-end">
              <form
                onSubmit={onSubmit}
                className="w-full max-w-md rounded-xl bg-white p-5 shadow-lg ring-1 ring-slate-200"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  Send quote to suppliers
                </h3>

                <div className="mt-4 space-y-3">
                  <input
                    name="item"
                    value={form.item}
                    onChange={onChange}
                    placeholder="What item you need?"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />

                  <textarea
                    name="details"
                    value={form.details}
                    onChange={onChange}
                    placeholder="Type more details"
                    rows={4}
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />

                  <div className="flex gap-3">
                    <input
                      name="qty"
                      value={form.qty}
                      onChange={onChange}
                      placeholder="Quantity"
                      inputMode="numeric"
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    />

                    <select
                      name="unit"
                      value={form.unit}
                      onChange={onChange}
                      className="w-28 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                      <option value="Pcs">Pcs</option>
                      <option value="Kg">Kg</option>
                      <option value="Box">Box</option>
                      <option value="Ltr">Ltr</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-1 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  >
                    Send inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
