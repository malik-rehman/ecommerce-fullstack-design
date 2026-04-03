
import logo from "../assets/logo-symbol.png";
import { FaHeart } from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import { MdPerson } from "react-icons/md";
import { IoMdCart } from "react-icons/io";


const Header = () => {
  return (
    <div className=" w-full bg-white border-b py-2">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">

        {/* Logo */}
       
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 text-white p-2 rounded-lg">
            <img src={logo} alt="" />
          </div>
          <h1 className="text-xl font-semibold text-gray-700">Brand</h1>
        </div>

        {/* Search Bar */}
          <div className="relative w-[50%] border border-[#0B76FF] rounded-lg">

          <input
            type="text"
            placeholder="Search"
            className="w-full border rounded-md py-2 pl-3 pr-40 outline-none"
          />

          {/* Dropdown */}
          <select className="absolute right-24 top-1/2 -translate-y-1/2 border-l p-2 bg-white text-gray-600 outline-none border-[#0B76FF]">
            <option>All category</option>
            <option>Shoes</option>
            <option>Clothes</option>
          </select>

          {/* Search Button */}
          <button className="absolute right-0 top-0 h-full bg-[#0B76FF] text-white px-6 rounded-r-md">
            Search
          </button>

        </div>

        {/* Right Icons */}
        <div className="flex gap-6 text-gray-600 text-sm">

          <div className="flex flex-col items-center cursor-pointer">
            <MdPerson size={30} />
            <span>Profile</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
           <MdMessage size={30} />
            <span>Message</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <FaHeart size={30}/>
            <span>Orders</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer ">
            <IoMdCart size={30}/>
            <span>My cart</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;