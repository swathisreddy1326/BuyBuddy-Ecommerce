import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function OrderSuccess() {
  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <div className="flex flex-col justify-center items-center py-24">

        <div className="bg-zinc-900 p-12 rounded-2xl shadow-xl text-center max-w-xl">

          <div className="text-8xl mb-6">
            ✅
          </div>

          <h1 className="text-5xl font-bold text-orange-500">
            Order Placed!
          </h1>

          <p className="text-gray-400 text-xl mt-6">
            Thank you for shopping with BuyBuddy.
          </p>

          <p className="text-gray-400 mt-4">
            Your order will be delivered within
            <span className="text-white font-semibold">
              {" "}3-5 business days.
            </span>
          </p>

          <h2 className="text-2xl mt-8 font-bold">
            Order ID
          </h2>

          <p className="text-orange-500 text-3xl mt-2 font-bold">
            #BB2026001
          </p>

          <Link
            to="/"
            className="inline-block mt-10 bg-orange-500 hover:bg-orange-600 px-10 py-4 rounded-lg text-xl font-bold"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default OrderSuccess;