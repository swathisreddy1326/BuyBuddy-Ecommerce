import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold text-center">
          Our <span className="text-orange-500">Products</span>
        </h1>

        <p className="text-center text-gray-400 mt-4">
          Discover premium quality products.
        </p>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-5 mt-10">
          <input
            type="text"
            placeholder="Search products..."
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-5 py-3 outline-none focus:border-orange-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-5 py-3"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Accessories</option>
            <option>Furniture</option>
          </select>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <h2 className="text-center text-2xl mt-20 text-gray-400">
            No products found.
          </h2>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default Shop;