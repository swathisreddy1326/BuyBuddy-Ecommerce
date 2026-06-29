import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();
  const { wishlist, addToWishlist } = useWishlist();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar />

        <div className="flex justify-center items-center h-[70vh]">
          <h1 className="text-5xl font-bold text-red-500">
            Product Not Found
          </h1>
        </div>

        <Footer />
      </div>
    );
  }

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to Cart 🛒`);
  };

  const handleWishlist = () => {
    if (!isWishlisted) {
      addToWishlist(product);
      alert(`${product.name} added to Wishlist ❤️`);
    } else {
      alert("Already added to Wishlist ❤️");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Product Image */}
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="w-full rounded-xl shadow-xl"
            />
          </div>

          {/* Product Details */}
          <div>

            <p className="text-orange-500 text-lg font-semibold">
              {product.category}
            </p>

            <h1 className="text-5xl font-bold mt-3">
              {product.name}
            </h1>

            <p className="text-orange-500 text-4xl font-bold mt-6">
              ₹{product.price}
            </p>

            <p className="text-gray-400 mt-8 leading-8 text-lg">
              Experience premium quality with this amazing product.
              Fast delivery, secure payment, hassle-free returns,
              and trusted quality only on BuyBuddy.
            </p>

            {/* Buttons */}
            <div className="flex gap-5 mt-10">

              <button
                onClick={handleAddToCart}
                className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg text-lg font-bold transition"
              >
                🛒 Add To Cart
              </button>

              <button
                onClick={handleWishlist}
                className={`px-8 py-4 rounded-lg text-lg font-bold transition ${
                  isWishlisted
                    ? "bg-pink-600"
                    : "bg-zinc-700 hover:bg-zinc-600"
                }`}
              >
                {isWishlisted
                  ? "❤️ Wishlisted"
                  : "🤍 Wishlist"}
              </button>

            </div>

            {/* Features */}
            <div className="mt-12 space-y-3 text-gray-300">

              <p>✅ Premium Quality</p>
              <p>🚚 Fast Delivery</p>
              <p>🔒 Secure Payment</p>
              <p>↩️ Easy Returns</p>

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
}

export default ProductDetails;