import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import products from "../data/products";

function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Side */}
        <div className="md:w-1/2">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Welcome to <br />
            <span className="text-orange-500">BuyBuddy</span>
          </h1>

          <p className="text-gray-400 text-xl mt-8">
            Shop smarter with premium products, fast delivery,
            and secure payments.
          </p>

          <Link to="/shop">
            <button className="mt-10 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300">
              Shop Now
            </button>
          </Link>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700"
            alt="Shopping"
            className="rounded-xl shadow-2xl w-full max-w-lg"
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;