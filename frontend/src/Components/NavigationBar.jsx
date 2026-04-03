import { IoMdCart } from "react-icons/io";
import { MdOutlineMenu } from "react-icons/md";
import { Link } from "react-router-dom";


const TopNavbar = () => {
  
  return (
    <div className="w-full bg-[#FFFFFF] text-gray-700 text-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">

        
        {/* Left Section */}
        <div className="flex items-center gap-6">

          <div className="flex items-center gap-2 cursor-pointer font-bold">
           <MdOutlineMenu size={40}/>
            <Link to="/sidebar">All Category</Link>
          </div>

          <Link className="hover:text-black font-bold" to="/">Home </Link>
          <a href="#" className="hover:text-black font-bold">Hot offers</a>
          <a href="#" className="hover:text-black font-bold">Gift boxes</a>
          <a href="#" className="hover:text-black font-bold">Projects</a>
          <a href="#" className="hover:text-black font-bold">Menu item</a>

          <div className="flex items-center gap-1 cursor-pointer font-bold">
            <span>Help</span>
            
          </div>

        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">

          <div className="flex items-center gap-1 cursor-pointer font-bold">
           <select name="" id=""> 
            <option className="font-bold" value="USA">English, USA</option>
            <option className="font-bold" value="PKR">Pakistan, Urdu</option>
            <option className="font-bold" value="AED">UAE, Arabic</option>
           </select>
            
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <select name="" id="">
                <option value="usa"> 
             <MdOutlineMenu size={40}/>helll
            </option>
            </select>
           
           
          </div>

        </div>

      </div>
    </div>
  );
};

export default TopNavbar;