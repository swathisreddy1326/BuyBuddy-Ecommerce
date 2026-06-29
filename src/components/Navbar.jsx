import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const totalCartItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    alert("Logged Out Successfully");
    navigate("/");
    window.location.reload();
  };

  return (
    <nav className="bg-black border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-orange-500"
        >
          🛍 BuyBuddy
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-white font-medium">

          <Link
            to="/"
            className="hover:text-orange-500 transition"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-orange-500 transition"
          >
            Shop
          </Link>

          <Link
            to="/wishlist"
            className="hover:text-pink-500 transition"
          >
            ❤️ Wishlist ({wishlist.length})
          </Link>

          {/* NEW - My Orders */}
          <Link
            to="/orders"
            className="hover:text-orange-500 transition"
          >
            📦 My Orders
          </Link>

          <Link
            to="/cart"
            className="hover:text-orange-500 transition"
          >
            🛒 Cart ({totalCartItems})
          </Link>

          {!currentUser ? (
            <>
              <Link
                to="/login"
                className="hover:text-orange-500 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="text-orange-500 font-semibold">
                👋 Hi, {currentUser.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;