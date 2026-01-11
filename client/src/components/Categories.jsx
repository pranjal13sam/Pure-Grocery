import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Vegetables & Fruits", icon: "🥦" },
  { name: "Dairy, Bread & Eggs", icon: "🥛" },
  { name: "Atta, Rice & Dal", icon: "🍚" },
  { name: "Breakfast & Instant Food", icon: "🥣" },
  { name: "Snacks & Munchies", icon: "🍪" },
  { name: "Cold Drinks & Juices", icon: "🥤" },
  { name: "Bakery & Biscuits", icon: "🍞" },
  { name: "Tea, Coffee & Health Drink", icon: "☕" },
  { name: "Masala, Oil & More", icon: "🛢️" },
  { name: "Sauces & Spreads", icon: "🥫" },
  { name: "Pharma & Wellness", icon: "💊" },
  { name: "Baby Care", icon: "👶" },
  { name: "Cleaning Essentials", icon: "🧹" },
  { name: "Home & Office", icon: "🏠" },
  { name: "Personal Care", icon: "🧴" },
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-12 px-4">
      <h2 className="text-2xl font-bold text-green-700 mb-4">Shop by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="bg-white border rounded-xl p-5 text-center shadow hover:shadow-lg cursor-pointer"
            onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
          >
            <div className="text-4xl">{cat.icon}</div>
            <p className="mt-3 font-medium">{cat.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
