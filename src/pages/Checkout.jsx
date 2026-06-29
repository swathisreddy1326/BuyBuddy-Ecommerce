import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleOrder = () => {
    if (!address.trim()) {
      alert("Please enter your delivery address.");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // Save order
    placeOrder(cartItems, total);

    // Clear cart
    clearCart();

    // Go to Success Page
    navigate("/success");
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold text-orange-500 mb-12">
          Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Delivery Address */}
          <div className="bg-zinc-900 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Delivery Address
            </h2>

            <textarea
              rows="6"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your full delivery address..."
              className="w-full bg-black border border-zinc-700 rounded-lg p-4 outline-none focus:border-orange-500"
            />

            <h2 className="text-2xl font-bold mt-8 mb-4">
              Payment Method
            </h2>

            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full bg-black border border-zinc-700 rounded-lg p-3"
            >
              <option>Cash on Delivery</option>
              <option>UPI</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
            </select>

          </div>

          {/* Order Summary */}
          <div className="bg-zinc-900 rounded-xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between mb-4"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <hr className="border-zinc-700 my-6" />

            <div className="flex justify-between text-3xl font-bold">
              <span>Total</span>
              <span className="text-orange-500">
                ₹{total}
              </span>
            </div>

            <button
              onClick={handleOrder}
              className="w-full mt-10 bg-orange-500 hover:bg-orange-600 py-4 rounded-lg text-xl font-bold"
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Checkout;