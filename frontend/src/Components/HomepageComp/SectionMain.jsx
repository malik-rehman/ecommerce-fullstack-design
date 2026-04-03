"use client";
import banner from "../../assets/banner.png";
const SectionMain = () => {
  const items = [
    "Automobiles",
    "Clothes and wear",
    "Home Interiors",
    "Computer and Tech",
    "Tools and Equipments",
    "Sports and Outdoor",
    "Animal and Pets ",
    "Machinery and Tools",
    "More Category",
  ];
  return (
    <div className="flex justify-center bg-slate-100 pt-3">
      <div className="bg-[#ffffff] w-[75%] max-w-295 h-auto border rounded-lg border-gray-200 flex gap-3   justify-between p-5">
        <div className=" w-[25%]">
          <ul className="menu menu-md w-fit p-0 flex flex-col gap-3.5">
            {items.map((item, idx) => (
              <li key={idx}>
                <a
                  href="/"
                  className="inter text-[17px] p-2 active:bg-blue-600! text-gray-600  hover:bg-blue-100! leading-7"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* section-2 */}
        <div className="relative">
          <img
            src="\image\15bee8c1b9d77e50133ea130b3270887efd96310.png"
            alt="not a pic"
          />
          <div className="">
            <p className="absolute top-15 left-20 text-2xl tracking-wider">
              Latest Trending
            </p>
            <p className="absolute top-24 left-20 text-3xl font-bold tracking-wider">
              Electronic items
            </p>
            <button className="absolute top-38 left-20 bg-[#ffff]  flex items-center justify-center py-1 px-2 text-lg rounded-md">
              Learn More
            </button>
          </div>
        </div>
        {/* SECTION 3 */}
        <div className="hidden md:flex w-[20%]    flex-col space-y-2">
          {/* <UserAction/> */}
          <div className="w-full h-23.75 relative bg-[#F38332] text-white rounded p-3">
            <p className="w-36">Get US $10 off with a new supplier</p>
          </div>
          <div
            style={{ backgroundColor: "rgba(85, 189, 195, 1)" }}
            className="w-full h-26.5 relative text-white rounded p-3"
          >
            <p className="w-35">Send quotes with supplier preferences</p>
          </div>
          <div
            style={{ backgroundColor: "rgba(85, 189, 195, 1)" }}
            className="w-full h-auto relative text-white rounded p-3"
          >
            <p className="w-35">Send quotes with supplier preferences vsdfsdsdsdsds vvv </p>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
};

export default SectionMain;
