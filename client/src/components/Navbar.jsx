import { assets } from "../assets/assets";
import { Search, ShoppingCart, User } from "lucide-react";
import { useState, useEffect } from "react";
import DeliveryTime from "./DeliveryTime";
import { useNavigate } from "react-router-dom";

// Clerk imports
import { SignedIn, SignedOut, UserButton, useClerk } from "@clerk/clerk-react";

const Navbar = () => {
  const placeholders = [
    "search 'milk'",
    "search 'paneer'",
    "search 'rice'",
    "search 'chocolate'",
    "search 'vegetables'",
    "search 'fruits'",
  ];

  const [index, setIndex] = useState(0);
  const [animateKey, setAnimateKey] = useState(0);

  const navigate = useNavigate();
  const { openSignIn } = useClerk();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % placeholders.length);
      setAnimateKey((prev) => prev + 1);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full shadow-md bg-white sticky top-8 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT SECTION — Logo + Delivery Component */}
        <div className="flex items-center gap-6 ">
          <div
            onClick={() => navigate("/")}
            className="cursor-pointer flex items-center gap-3 border-r pr-6 border-gray-300"
          >
            <img src={assets.pure_Grocery} className="w-12 h-12" />
            <h1 className="text-2xl font-bold text-green-700">Pure Grocery</h1>
          </div>

          <DeliveryTime />
        </div>

        {/* MIDDLE SECTION — Search Bar */}
        <div className="relative hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-md shadow-inner w-[400px] border border-gray-100">
          <Search size={20} className="text-gray-500" />
          <input
            type="text"
            className="ml-3 bg-transparent outline-none w-full text-gray-700"
          />
          <span
            key={animateKey}
            className="placeholder-animate pointer-events-none text-gray-500 absolute left-10"
          >
            {placeholders[index]}
          </span>
        </div>

        {/* RIGHT SECTION — Clerk Auth + Cart */}
        <div className="flex items-center gap-6">

          {/* CART BUTTON */}
          <button
            onClick={() => navigate("/add-to-cart")}
            className="cursor-pointer flex items-center gap-2 text-gray-600 hover:text-green-600"
          >
            <ShoppingCart size={22} />
            Cart
          </button>

          {/* SHOW LOGIN BUTTON ONLY WHEN LOGGED OUT */}
          <SignedOut>
            <button
              onClick={() =>
                openSignIn({
                  redirectUrl: "/", // Bring user back after login
                })
              }
              className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 duration-200"
            >
              <User size={20} />
              Login
            </button>
          </SignedOut>

          {/* SHOW USER AVATAR ONLY WHEN LOGGED IN */}
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </SignedIn>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
