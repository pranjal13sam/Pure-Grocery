import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { productsData } from "../assets/assets";
import * as FaIcons from "react-icons/fa";
import * as GiIcons from "react-icons/gi";
import SimilarProducts from "../components/SimilarProducts";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useUser, useClerk } from "@clerk/clerk-react";   // <-- ADDED

// Merge all icon packs to access by string names
const iconMap = { ...FaIcons, ...GiIcons };

const ProductDetail = () => {
  const { categoryName, productName } = useParams();
  const decodedCategory = decodeURIComponent(categoryName);
  const decodedProduct = decodeURIComponent(productName);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useUser();       // <-- ADDED
  const { openSignIn } = useClerk(); // <-- ADDED

  const products = productsData[decodedCategory] || [];
  const product = products.find((p) => p.name === decodedProduct);

  const [selectedImage, setSelectedImage] = useState(
    product?.images?.[0] || null
  );

  if (!product) {
    return <p className="p-6 text-red-500">Product not found!</p>;
  }

  return (
    <div className="p-6 mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        {/* LEFT: Image Gallery */}
        <div className="flex-1 flex flex-col items-center">
          <div className="w-full h-64 border rounded-lg flex items-center justify-center bg-white">
            {selectedImage ? (
              <img src={selectedImage} className="h-full object-contain" />
            ) : (
              <>
                {Array.isArray(product.icon) ? (
                  <div className="flex gap-4">
                    {product.icon.map((iconName, index) => {
                      const IconComponent = iconMap[iconName];
                      return IconComponent ? (
                        <IconComponent
                          key={index}
                          className="text-8xl text-gray-700"
                        />
                      ) : null;
                    })}
                  </div>
                ) : (
                  (() => {
                    const SingleIcon = iconMap[product.icon];
                    return SingleIcon ? (
                      <SingleIcon className="text-8xl text-gray-700" />
                    ) : null;
                  })()
                )}
              </>
            )}
          </div>

          {product.images && (
            <div className="flex gap-3 mt-4">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  onClick={() => setSelectedImage(img)}
                  className={`w-16 h-16 object-contain p-1 rounded-lg border cursor-pointer ${
                    selectedImage === img
                      ? "border-green-600"
                      : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: Details */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-green-700">{product.name}</h1>
          <p className="text-xl font-semibold text-green-600">
            {product.price}
          </p>

          <p className="text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <ul className="list-disc list-inside text-gray-600">
            <li>Specification 1</li>
            <li>Specification 2</li>
            <li>Specification 3</li>
          </ul>

          {/* ADD TO CART BUTTON WITH LOGIN CHECK */}
          <button
            onClick={() => {
              if (!user) {
                openSignIn(); // 🔥 Opens Clerk login popup
                return;
              }

              dispatch(
                addToCart({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  img: product.img || product.images?.[0],
                })
              );

              navigate("/add-to-cart");
            }}
            className="cursor-pointer mt-4 w-full md:w-1/2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <SimilarProducts
        products={products}
        currentProduct={product}
        categoryName={categoryName}
      />
    </div>
  );
};

export default ProductDetail;
