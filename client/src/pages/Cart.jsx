import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../store/cartSlice";
import { useUser, useClerk } from "@clerk/clerk-react";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const { user } = useUser();
  const { openSignIn } = useClerk();

  const totalAmount = cartItems.reduce((total, item) => {
    const cleanPrice = parseFloat(item.price.replace("₹", ""));
    return total + item.quantity * cleanPrice;
  }, 0);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-6">My Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-lg">Your cart is empty 🙂</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center p-4 bg-white border rounded-xl shadow-sm"
            >
              <img
                src={item.img || item.images?.[0]}
                alt={item.name}
                className="w-20 h-20 object-contain"
              />

              <div className="ml-4 flex-1">
                <h2 className="font-semibold text-lg">{item.name}</h2>

                <p className="text-green-600 font-bold">
                  ₹{item.price.replace("₹", "")}
                </p>

                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => dispatch(decreaseQty(item.id))}
                    className="px-3 py-1 bg-gray-200 rounded-lg text-lg"
                  >
                    -
                  </button>

                  <span className="font-semibold">{item.quantity}</span>

                  <button
                    onClick={() => dispatch(increaseQty(item.id))}
                    className="px-3 py-1 bg-gray-200 rounded-lg text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-500 font-semibold text-sm ml-3"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-4 p-4 bg-white border rounded-xl shadow-sm">
            <div className="flex justify-between font-bold text-lg">
              <span>Total Amount:</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            {/* 🔥 Login-required checkout button */}
            <button
              disabled={!user}
              onClick={() => alert("Proceeding to checkout...")}
              className={`mt-4 w-full py-3 rounded-lg text-lg transition ${
                user
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              Proceed to Checkout
            </button>

            {/* 🔔 Message for not logged-in users */}
            {!user && (
              <p className="text-center text-red-600 mt-2 font-medium">
                Please login to continue
              </p>
            )}
          </div>

          {/* Login Here Button */}
          {!user && (
            <button
              onClick={() => openSignIn({ redirectUrl: "/add-to-cart" })}
              className="mt-2 w-full border-2 border-green-600 text-green-700 py-2 rounded-lg font-semibold hover:bg-green-50"
            >
              Login to Continue
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Cart;
