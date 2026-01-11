import { FaAppleAlt, FaCheese, FaBreadSlice, FaLeaf } from "react-icons/fa";

const products = [
  { name: "Fresh Tomatoes", price: "₹40/kg", icon: <FaLeaf className="text-4xl mx-auto" /> },
  { name: "Onions", price: "₹30/kg", icon: <FaLeaf className="text-4xl mx-auto" /> },
  { name: "Milk 1L", price: "₹55", icon: <FaCheese className="text-4xl mx-auto" /> },
  { name: "Basmati Rice", price: "₹120/kg", icon: <FaBreadSlice className="text-4xl mx-auto" /> },
];

const Products = () => {
  return (
    <div className="mt-12 px-4">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Trending Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div
            key={i}
            className="bg-white border rounded-xl shadow hover:shadow-lg p-4 flex flex-col items-center"
          >
            {/* Icon placeholder */}
            {p.icon}

            <h3 className="mt-3 text-lg font-semibold text-center">{p.name}</h3>
            <p className="text-green-700 font-bold">{p.price}</p>

            <button className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
