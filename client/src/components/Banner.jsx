import {assets} from "../assets/assets";
import { FaPills } from "react-icons/fa";
import { GiChocolateBar } from "react-icons/gi";
import { FiArrowRight } from "react-icons/fi";

const Banner = () => {
  return (
    <div className="w-full mt-6 px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl overflow-hidden ">
      {/* FULL WIDTH BANNER - Grocery */}
      <div className="md:col-span-2 w-full rounded-xl overflow-hidden shadow-md relative">
        <img
          src={assets.Banner_grocery}
          alt="Grocery Banner"
          className="w-full object-contain"
        />
        {/* Responsive Shop Now Button */}
       <button className="absolute left-4 md:left-8 lg:left-28 top-1/2 md:top-60 transform -translate-y-1/2 flex items-center gap-2  md:px-3 md:py-2 bg-white text-green-700  rounded-full shadow-lg hover:bg-gray-100 transition cursor-pointer">
    Shop Now <FiArrowRight className="text-base md:text-lg" />
  </button>
      </div>

      {/* HALF WIDTH BANNER - Chocolate */}
      <div className="w-full h-[250px] rounded-xl shadow-md bg-yellow-400 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Running Low on Chocolates? 🍫
        </h1>
        <p className="text-gray-700 mb-4">
          Grab your favorite treats before they’re gone!
        </p>
        <div className="flex gap-3 text-4xl text-brown-800 mb-4">
          <GiChocolateBar />
          <GiChocolateBar />
          <GiChocolateBar />
        </div>
        {/* Shop Now Button */}
        <button className="cursor-pointer mt-auto flex items-center gap-2 px-4 py-2 bg-gray-900 text-yellow-400 font-semibold rounded-full hover:bg-gray-800 transition">
          Shop Now <FiArrowRight />
        </button>
      </div>

      {/* HALF WIDTH BANNER - Medicines */}
      <div className="w-full h-[250px] rounded-xl shadow-md bg-teal-400 flex flex-col items-center justify-center text-center p-4 relative overflow-hidden">
        <h1 className="text-2xl font-bold text-white mb-2">
          Need Medicines? 💊
        </h1>
        <p className="text-white mb-4">
          Order now and get it delivered quickly!
        </p>
        <div className="flex gap-3 text-4xl text-white mb-4">
          <FaPills />
          <FaPills />
          <FaPills />
        </div>
        {/* Shop Now Button */}
        <button className="cursor-pointer mt-auto flex items-center gap-2 px-4 py-2 bg-white text-teal-600 font-semibold rounded-full hover:bg-gray-100 transition">
          Shop Now <FiArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Banner;
