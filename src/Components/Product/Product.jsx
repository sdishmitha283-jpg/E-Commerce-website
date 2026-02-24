import React, { useState } from "react";
import products from "./Data";
import { GoHeartFill } from "react-icons/go";

const Product = ({ searchTerm = "", addToCard, addToWishlist, wishlist }) => {
  const categories = ["All", "Men", "Women", "Kids", "New Arrivals", "On Sale"];

  const [activeTab, setActiveTab] = useState("All");

  // Filter Products
  const filteredItems = products.filter((item) => {
    const matchesCategory =
      activeTab === "All" ||
      (activeTab === "New Arrivals" && item.newArrival) ||
      (activeTab === "On Sale" && item.onSale) ||
      activeTab === item.category;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="product-section" className="max-w[1200px] mx-auto px-6 py-10">
      {/* Tabs */}
      <div className="flex gap-3 justify-center items-center mt-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`py-2 px-8 rounded-full text-lg cursor-pointer transition 
              ${
                activeTab === category
                  ? "bg-green-600 text-white"
                  : "bg-zinc-100 text-zinc-800"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div className="grid grid-cols-4 gap-9 mt-12">
        {filteredItems.length === 0 ? (
          <p className="text-center col-span-4 text-zinc-800 text-lg">
            No Product Found
          </p>
        ) : (
          filteredItems.map((product) => (
            <div
              key={product.id}
              className="bg-zinc-100 p-5 border border-zinc-300 rounded-lg"
            >
              {/* Wishlist & Badge */}
              <div className="flex justify-between items-center">
                <button
                  className={`text-3xl cursor-pointer ${
                    wishlist.some((item) => item.id === product.id)
                      ? "text-red-600"
                      : "text-zinc-300"
                  }`}
                  onClick={() => addToWishlist(product)}
                >
                  <GoHeartFill />
                </button>

                {(product.onSale || product.newArrival) && (
                  <span
                    className={`px-3 py-1 text-white text-sm rounded ${
                      product.onSale ? "bg-red-600" : "bg-green-600"
                    }`}
                  >
                    {product.onSale ? "Sale" : "New"}
                  </span>
                )}
              </div>

              {/* Image */}
              <div className="w-full h-[30vh] flex justify-center items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="text-center mt-3">
                <h3 className="text-[1.4rem] font-semibold">{product.name}</h3>

                <div className="mt-2 mb-4">
                  {product.onSale && (
                    <span className="text-zinc-500 font-semibold text-lg line-through mr-4">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-red-600 font-semibold text-lg">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <button
                  className="bg-green-600 text-white text-lg py-2 w-full rounded-lg cursor-pointer active:bg-green-800"
                  onClick={() => addToCard(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Product;
