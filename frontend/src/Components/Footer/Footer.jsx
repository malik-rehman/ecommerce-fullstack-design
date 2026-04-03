import { RiFacebookCircleFill } from "react-icons/ri";
import { FaTwitter } from "react-icons/fa";
import { BiLogoLinkedinSquare } from "react-icons/bi";
import { FaYoutube } from "react-icons/fa";
import logo1 from "../../assets/logo-symbol.png";


const links = [
  {
    title: "About",
    items: ["About Us", "Find store", "Categories", "Blogs"],
  },
  {
    title: "Partnership",
    items: ["About Us", "Find store", "Categories", "Blogs"],
  },
  {
    title: "Information",
    items: ["Help Center", "Money Refund", "Shipping", "Contact us"],
  },
  {
    title: "For users",
    items: ["Login", "Register", "Settings", "My Orders"],
  },
];

const logo = [
  { icon: <RiFacebookCircleFill size={22} /> },
  { icon: <FaTwitter size={22}/> },
  { icon: <BiLogoLinkedinSquare size={22}/> },
  { icon: <RiFacebookCircleFill /> },
  { icon: <FaYoutube size={22}/> },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#ffff] ">
      {/* Top */}
      <div className=" mx-auto max-w-6xl px-4 py-10">
        <div className=" grid gap-8 md:grid-cols-8">
          {/* Brand */}
          <div className=" md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
                <img src={logo1} alt="" />
              </div>
              <span className="text-lg font-semibold text-slate-900">
                Brand
              </span>
            </div>

            <p className="mt-3 max-w-xs text-sm text-slate-500">
              Best information about the company goes here but now lorem ipsum
              is
            </p>

            <div className="mt-4 flex gap-2">
              {logo.map((x) => (
                <button
                  key={x}
                  className="flex cursor-pointer h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-semibold text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
                >
                  {x.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {links.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-slate-900">
                {col.title}
              </h4>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-slate-700"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Get app */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Get app</h4>
            <div className="mt-3 space-y-2">
              <a
                href="#"
                className="block w-36 overflow-hidden rounded-lg bg-black px-3 py-2 text-white"
              >
                <p className="text-[10px] leading-none text-white/80">
                  Download on the
                </p>
                <p className="text-sm font-semibold leading-none">App Store</p>
              </a>

              <a
                href="#"
                className="block w-36 overflow-hidden rounded-lg bg-black px-3 py-2 text-white"
              >
                <p className="text-[10px] leading-none text-white/80">
                  Get it on
                </p>
                <p className="text-sm font-semibold leading-none">
                  Google Play
                </p>
              </a>
            </div>
          </div>
        </div>
      </div> 

      {/* Bottom */}
      <div className="border-t border-slate-200 bg-slate-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-sm text-slate-500">© 2023 Ecommerce.</p>

          <button className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800">
            <span>🇺🇸</span>
            <span>English</span>
            <span className="text-xs">⌃</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
