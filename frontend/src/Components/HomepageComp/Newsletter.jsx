import { useState } from "react";
import { MdOutlineMail } from "react-icons/md";
export default function Newsletter() {
  const [email, setEmail] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    
  };

  return (
    <section className="w-full bg-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="text-center">
          <h2 className="text-lg font-semibold text-slate-900">
            Subscribe on our newsletter
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Get daily news on upcoming offers from many suppliers all over the
            world
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-5 flex w-full items-center justify-center gap-2"
          >
            <div className="relative w-full max-w-sm">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
               <MdOutlineMail />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Email"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}