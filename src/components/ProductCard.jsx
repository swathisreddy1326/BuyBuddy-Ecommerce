import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ id, image, name, price, category }) {
  const { wishlist, addToWishlist } = useWishlist();

  const isWishlisted = wishlist.some((item) => item.id === id);

  return (
    <div className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 relative">

      {/* Wishlist Button */}
      <button
        onClick={() =>
          addToWishlist({
            id,
            image,
            name,
            price,
            category,
          })
        }
        className="absolute top-3 right-3 text-3xl z-10"
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      {/* Product Image */}
      <img
        src={image}
        alt={name}
        className="w-full h-60 object-cover"
      />

      {/* Product Details */}
      <div className="p-5">

        <p className="text-sm text-gray-400">
          {category}
        </p>

        <h2 className="text-2xl font-bold mt-2">
          {name}
        </h2>

        <p className="text-orange-500 text-3xl font-bold mt-4">
          ₹{price}
        </p>

        <Link to={`/product/${id}`}>
          <button className="w-full mt-6 bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-bold transition">
            View Details
          </button>
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;