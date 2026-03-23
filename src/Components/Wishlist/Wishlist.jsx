import React from "react";
import { GoHeartFill } from "react-icons/go";
import { FaTimes, FaTrash } from "react-icons/fa";

const Wishlist = ({
  activePanel,
  handleClose,
  wishlist,
  addToCart,
  clearWishlist,
  removeFromWishlist,
}) => {
  return (
    <>
      {/* Overlay */}
      {activePanel === "wishlist" && (
        <div
          className="fixed inset-0 bg-black/30 z-30 backdrop-blur-sm"
          onClick={handleClose}
        />
      )}

      <div
        className={`flex flex-col justify-between bg-white fixed right-0 top-0 h-full w-[420px] z-40 border-l border-zinc-200 shadow-2xl transform transition-transform duration-300
        ${activePanel === "wishlist" ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100 bg-red-50">
          <div className="flex items-center gap-3">
            <GoHeartFill className="text-red-500 text-2xl" />
            <h3 className="text-xl font-bold text-zinc-800">Your Wishlist</h3>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-zinc-200 hover:bg-zinc-300 flex items-center justify-center text-zinc-600 transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* Wishlist Items */}
        <div className="flex-1 flex flex-col gap-0 overflow-y-auto scroll">
          {wishlist.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-4">
              <GoHeartFill className="text-6xl text-zinc-200" />
              <p className="text-lg font-medium">Your wishlist is empty</p>
              <p className="text-sm text-zinc-400">Save items you love!</p>
            </div>
          ) : (
            wishlist.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 px-5 py-4 border-b border-zinc-100 hover:bg-zinc-50 transition-colors"
              >
                {/* Image */}
                <div className="w-16 h-16 bg-zinc-100 rounded-xl flex-shrink-0 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-zinc-800 text-sm truncate pr-2">
                      {product.name}
                    </h4>
                    <button
                      className="w-7 h-7 bg-red-100 hover:bg-red-500 rounded-full text-red-500 hover:text-white flex justify-center items-center cursor-pointer transition-colors flex-shrink-0"
                      onClick={() => removeFromWishlist && removeFromWishlist(product)}
                      title="Remove from wishlist"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>

                  <p className="text-xs text-zinc-400 mt-0.5">Added: {product.addDate}</p>

                  <div className="flex justify-between items-center mt-2">
                    <div className="flex items-center gap-1">
                      {product.onSale && (
                        <span className="text-zinc-400 text-xs line-through">
                          ${product.oldPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-green-700 font-bold text-sm">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <button
                      className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors cursor-pointer"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Buttons */}
        {wishlist.length > 0 && (
          <div className="border-t border-zinc-100 px-6 py-5">
            <button
              className="w-full bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors"
              onClick={clearWishlist}
            >
              Clear All Wishlist
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
