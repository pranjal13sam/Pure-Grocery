import { useParams } from "react-router-dom";
import { productsData } from "../assets/assets";
import { FaStar } from "react-icons/fa"; // optional
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Category = () => {
  const { categoryName } = useParams();
    const navigate = useNavigate();
  const decodedCategory = decodeURIComponent(categoryName);

  const products = productsData[decodedCategory] || [];

  return (
    <div className="p-4 cursor-pointer">
      <h1 className="text-2xl font-bold mb-4 text-green-700">
        {decodedCategory.replace("&", "and")}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {products.map((product, i) => (
          <div
            key={i}
            onClick={() =>
              navigate(
                `/product/${encodeURIComponent(
                  decodedCategory
                )}/${encodeURIComponent(product.name)}`
              )
            }
            className="relative bg-white border rounded-xl shadow-sm hover:shadow-md transition p-3 flex flex-col items-center cursor-pointer"
          >
            {/* Discount Badge */}
            {product.discount && (
              <div
                className="absolute top-0 left-3 bg-blue-600 text-white text-[10px] font-bold 
                  px-2 py-1 rounded-b-lg shadow-md"
              >
                {product.discount} OFF
              </div>
            )}
            {/* Delivery Time */}
            <div className="absolute top-2 right-2 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-md">
              ⏱ {product.deliveryTime || "8 MINS"}
            </div>

            {/* Product Image */}
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-28 object-contain mb-2"
            />

            {/* Title */}
            <h3 className="font-semibold text-sm">{product.name}</h3>

            {/* Pack Info */}
            {product.pack && (
              <p className="text-xs text-gray-500 my-1">{product.pack}</p>
            )}

            <div className="mt-1 w-full flex items-center justify-between">
              {/* Price Row */}
              <div className="text-green-700 font-bold text-sm">
                {product.price}
                {product.originalPrice && (
                  <span className="line-through ml-2 text-gray-400 text-xs">
                    {product.originalPrice}
                  </span>
                )}
              </div>

              {/* Add Button */}
              <button className="cursor-pointer w-1/2 bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-green-700">
                ADD
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
