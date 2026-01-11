import { useNavigate } from "react-router-dom";
import * as FaIcons from "react-icons/fa";
import * as GiIcons from "react-icons/gi";

const iconMap = { ...FaIcons, ...GiIcons };

const SimilarProducts = ({ products, currentProduct, categoryName }) => {
  const navigate = useNavigate();

  const similarProducts = products.filter(
    (p) => p.name !== currentProduct.name
  );

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4 text-green-700">
        Similar Products
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {similarProducts.map((product, i) => (
          <div
            key={i}
            onClick={() =>
              navigate(
                `/product/${encodeURIComponent(
                  categoryName
                )}/${encodeURIComponent(product.name)}`
              )
            }
            className="relative bg-white border rounded-xl shadow-sm hover:shadow-md transition p-3 flex flex-col items-center cursor-pointer"
          >
            {/* Discount Badge */}
            {product.discount && (
              <div className="absolute top-0 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-b-lg shadow-md">
                {product.discount} OFF
              </div>
            )}

            {/* Delivery Time */}
            <div className="absolute top-2 right-2 bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-md">
              ⏱ {product.deliveryTime || "8 MINS"}
            </div>

            {/* Product Image or Icon */}
            {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-28 object-contain mb-2"
              />
            ) : product.icon ? (
              <div className="w-full h-28 flex items-center justify-center mb-2">
                {Array.isArray(product.icon) ? (
                  <div className="flex gap-2">
                    {product.icon.map((iconName, idx) => {
                      const Icon = iconMap[iconName];
                      return Icon ? (
                        <Icon key={idx} className="text-4xl text-green-700" />
                      ) : null;
                    })}
                  </div>
                ) : (
                  (() => {
                    const SingleIcon = iconMap[product.icon];
                    return SingleIcon ? (
                      <SingleIcon className="text-4xl text-green-700" />
                    ) : null;
                  })()
                )}
              </div>
            ) : null}

            {/* Title */}
            <h3 className="font-semibold text-sm">{product.name}</h3>

            {/* Pack Info */}
            {product.pack && (
              <p className="text-xs text-gray-500 my-1">{product.pack}</p>
            )}

            {/* Price + Add Button */}
            <div className="mt-1 w-full flex items-center justify-between">
              <div className="text-green-700 font-bold text-sm">
                {product.price}
                {product.originalPrice && (
                  <span className="line-through ml-2 text-gray-400 text-xs">
                    {product.originalPrice}
                  </span>
                )}
              </div>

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

export default SimilarProducts;
