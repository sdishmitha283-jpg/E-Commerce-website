import React from "react";
import products from "./Data";
import { GoHeartFill } from "react-icons/go";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

// Static star ratings per product id
const ratings = {
  1: 4.5, 2: 4.0, 3: 5.0, 4: 4.2, 5: 3.8,
  6: 4.7, 7: 4.1, 8: 4.6, 9: 4.3, 10: 3.9,
  11: 4.8, 12: 4.4, 13: 4.0, 14: 4.5, 15: 3.7,
  16: 4.9, 17: 4.2, 18: 4.6, 19: 4.1, 20: 4.3,
};

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
    } else {
      stars.push(<FaRegStar key={i} className="text-yellow-300" />);
    }
  }
  return (
    <div className="flex items-center justify-center gap-0.5 text-sm">
      {stars}
      <span className="text-zinc-500 text-xs ml-1">({rating})</span>
    </div>
  );
};

const Product = ({ searchTerm = "", addToCart, addToWishlist, wishlist }) => {
  const categories = ["All", "Men", "Women", "Kids", "New Arrivals", "On Sale"];
  const [activeTab, setActiveTab] = React.useState("All");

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
    <section id="product-section" className="max-w-[1200px] mx-auto px-6 py-10">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 justify-center items-center mt-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`py-2 px-6 rounded-full text-sm font-medium cursor-pointer transition-all duration-200
              ${
                activeTab === category
                  ? "bg-green-600 text-white shadow-lg shadow-green-500/30 scale-105"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Count */}
      <p className="text-center text-zinc-400 text-sm mt-4">
        {filteredItems.length} product{filteredItems.length !== 1 ? "s" : ""} found
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {filteredItems.length === 0 ? (
          <div className="col-span-4 text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-zinc-500 text-lg">No products found</p>
            <p className="text-zinc-400 text-sm mt-1">Try a different search or category</p>
          </div>
        ) : (
          filteredItems.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-zinc-200 rounded-2xl p-5 group hover:shadow-xl hover:shadow-zinc-200/60 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Wishlist & Badge */}
              <div className="flex justify-between items-center mb-2">
                <button
                  className={`text-2xl cursor-pointer transition-transform hover:scale-125 ${
                    wishlist.some((item) => item.id === product.id)
                      ? "text-red-500"
                      : "text-zinc-300 hover:text-red-400"
                  }`}
                  onClick={() => addToWishlist(product)}
                  title="Add to wishlist"
                >
                  <GoHeartFill />
                </button>

                {(product.onSale || product.newArrival) && (
                  <span
                    className={`px-3 py-1 text-white text-xs font-semibold rounded-full ${
                      product.onSale
                        ? "bg-red-500"
                        : "bg-green-500"
                    }`}
                  >
                    {product.onSale ? "🔥 Sale" : "✨ New"}
                  </span>
                )}
              </div>

              {/* Image */}
              <div className="w-full h-[28vh] flex justify-center items-center bg-zinc-50 rounded-xl overflow-hidden mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Details */}
              <div className="text-center">
                <h3 className="text-base font-semibold text-zinc-800 mb-1 truncate">
                  {product.name}
                </h3>

                {/* Star Rating */}
                <StarRating rating={ratings[product.id] || 4.0} />

                {/* Price */}
                <div className="mt-2 mb-4 flex items-center justify-center gap-2">
                  {product.onSale && (
                    <span className="text-zinc-400 font-medium text-sm line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-green-700 font-bold text-lg">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <button
                  className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white text-sm font-semibold py-2.5 w-full rounded-xl cursor-pointer transition-colors duration-200 shadow-md hover:shadow-green-500/30"
                  onClick={() => addToCart(product)}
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
