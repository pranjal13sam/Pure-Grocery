import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import {assets} from "../assets/assets"; // make sure pure_grocery.png is here

const Footer = () => {
  return (
    <footer className="mt-16 py-4 px-2 text-green-900 bg-linear-to-r from-green-200 via-green-100 to-green-300">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="flex flex-col items-start">
          <img
            src={assets.pure_Grocery}
            alt="Pure Grocery Logo"
            className="w-24 md:w-28 mb-2 ml-5"
          />
          <p className=" mt-1 text-xs opacity-90 ">Freshness | Quality | Fast Delivery</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-1 text-sm opacity-90">
            <li className="hover:underline cursor-pointer">Home</li>
            <li className="hover:underline cursor-pointer">Shop</li>
            <li className="hover:underline cursor-pointer">Categories</li>
            <li className="hover:underline cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="font-semibold mb-3">Customer Service</h4>
          <ul className="space-y-1 text-sm opacity-90">
            <li className="hover:underline cursor-pointer">FAQ</li>
            <li className="hover:underline cursor-pointer">Shipping</li>
            <li className="hover:underline cursor-pointer">Returns</li>
            <li className="hover:underline cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-3 text-lg">
            <FaFacebookF className="hover:text-green-700 cursor-pointer" />
            <FaInstagram className="hover:text-green-700 cursor-pointer" />
            <FaTwitter className="hover:text-green-700 cursor-pointer" />
            <FaLinkedinIn className="hover:text-green-700 cursor-pointer" />
          </div>
          <p className="mt-4 text-sm opacity-90">
            Email: support@puregrocery.com
            <br />
            Phone: +91 9876543210
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-green-300 pt-4 text-xs opacity-70 text-center">
        © 2025 Pure Grocery. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
