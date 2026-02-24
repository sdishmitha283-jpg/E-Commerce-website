import React from "react";

const Wishlist = ({
  activePanel,
  handleClose,
  wishlist,
  addToCard,
  clearWishlist,
}) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed right-0 top-0 h-full w[400px] z-40 border-l border-zinc-300 py-7 transform transition-transform duration-300
      ${activePanel === "wishlist" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Heading */}
      <div className="px-10">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Wishlist
        </h3>
      </div>

      {/* Wishlist Items */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto px-4">
        {wishlist.length === 0 ? (
          <p className="text-zinc-800 text-center">Your wishlist is empty...</p>
        ) : (
          wishlist.map((product, index) => (
            <div
              key={product.id}
              className={`flex items-center gap-3 px-5 py-3 rounded-lg shadow
              ${index % 2 === 0 ? "bg-green-100" : "bg-white"}`}
            >
              {/* Image */}
              <div className="w-20 h-20">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-semibold text-zinc-800 text-lg">
                    {product.name}
                  </h4>
                  <p className="text-sm text-zinc-500">
                    Added: {product.addDate}
                  </p>
                </div>

                <div className="mt-2 flex justify-between items-center">
                  <div>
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
                    className="bg-green-600 text-white text-sm px-5 py-1.5 rounded-full active:bg-green-700 cursor-pointer"
                    onClick={() => addToCard(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 px-10">
        <button
          className="flex-1 bg-zinc-400 text-white py-3 rounded-lg cursor-pointer active:bg-zinc-500"
          onClick={handleClose}
        >
          Close
        </button>

        <button
          className="flex-1 bg-green-600 text-white py-3 rounded-lg cursor-pointer active:bg-green-700"
          onClick={clearWishlist}
        >
          Clear All
        </button>
      </div>
    </div>
  );
};

export default Wishlist;
