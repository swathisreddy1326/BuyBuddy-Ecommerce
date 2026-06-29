import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-14">
        <h1 className="text-6xl font-bold text-orange-500 mb-10">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <h2 className="text-2xl text-gray-400">
            Your cart is empty.
          </h2>
        ) : (
          <>
            <div className="space-y-8">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-zinc-900 rounded-xl p-6 flex justify-between items-center"
                >
                  <div className="flex gap-8">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-40 h-40 rounded-lg object-cover"
                    />

                    <div>
                      <h2 className="text-4xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-orange-500 text-2xl mt-3">
                        ₹{item.price}
                      </p>

                      <div className="flex items-center gap-5 mt-6">
                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          className="bg-red-500 px-5 py-2 rounded"
                        >
                          -
                        </button>

                        <span className="text-2xl">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          className="bg-green-500 px-5 py-2 rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <h2 className="text-3xl text-orange-500 font-bold">
                      ₹{item.price * item.quantity}
                    </h2>

                    <button
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                      className="mt-6 bg-red-600 px-6 py-3 rounded-lg"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-zinc-900 rounded-xl mt-10 p-8 flex justify-between items-center">
              <h1 className="text-5xl font-bold">
                Total
              </h1>

              <h1 className="text-5xl font-bold text-orange-500">
                ₹{total}
              </h1>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-orange-500 hover:bg-orange-600 py-5 rounded-xl text-2xl font-bold mt-8"
            >
              Proceed to Checkout
            </button>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Cart;