import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
    alert(`${product.name} moved to Cart 🛒`);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold text-pink-500 mb-10">
          ❤️ My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-400 mt-4">
              Save your favourite products here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlist.map((item) => (

              <div
                key={item.id}
                className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5">

                  <p className="text-sm text-gray-400">
                    {item.category}
                  </p>

                  <h2 className="text-2xl font-bold mt-2">
                    {item.name}
                  </h2>

                  <p className="text-orange-500 text-3xl font-bold mt-3">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() => handleMoveToCart(item)}
                    className="w-full mt-6 bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-bold"
                  >
                    🛒 Move to Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="w-full mt-3 bg-red-500 hover:bg-red-600 py-3 rounded-lg font-bold"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

      <Footer />
    </div>
  );
}

export default Wishlist;