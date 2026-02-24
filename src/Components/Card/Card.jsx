import React from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Card = ({
  activePanel,
  handleClose,
  cart,
  removeItem,
  quantityIncrement,
  quantityDecrement,
  subtotal,
  shippingFee,
  orderTotal,
  setOrderSummary,
}) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 bg-zinc-100 fixed right-0 top-0 h-full w[400px] z-40 border-l border-zinc-300 py-7 transform transition-transform duration-300
      ${activePanel === "card" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Heading */}
      <div className="px-10">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Cart
        </h3>
      </div>

      {/* Cart Items */}
      <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {cart.length === 0 ? (
          <p className="text-zinc-800 text-center">Your cart is empty...</p>
        ) : (
          cart.map((product, index) => (
            <div
              key={product.id}
              className={`flex items-center gap-3 px-5 py-3 border-b border-zinc-300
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
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-zinc-800 text-lg">
                    {product.name}
                  </h4>

                  <button
                    className="w-8 h-8 bg-red-600 rounded-full text-white flex justify-center items-center cursor-pointer active:bg-red-700"
                    onClick={() => removeItem(product)}
                  >
                    <FaTrash />
                  </button>
                </div>

                <div className="flex justify-between items-center mt-2">
                  <div>
                    {product.onSale && (
                      <span className="text-zinc-500 font-semibold text-lg line-through mr-3">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-red-600 font-semibold text-lg">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      className="w-7 h-7 bg-green-600 rounded-full text-white flex justify-center items-center text-sm cursor-pointer active:bg-green-700"
                      onClick={() => quantityDecrement(product.id)}
                    >
                      <FaMinus />
                    </button>

                    <span className="font-semibold">{product.quantity}</span>

                    <button
                      className="w-7 h-7 bg-green-600 rounded-full text-white flex justify-center items-center text-sm cursor-pointer active:bg-green-700"
                      onClick={() => quantityIncrement(product.id)}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Totals */}
      <div className="px-10 border-t border-zinc-300 pt-4">
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Shipping</span>
          <span>${shippingFee.toFixed(2)}</span>
        </div>

        <div className="flex justify-between font-bold text-green-700">
          <span>Order Total</span>
          <span>${orderTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 px-10">
        <button
          className="flex-1 bg-gray-400 text-white py-2 rounded cursor-pointer"
          onClick={handleClose}
        >
          Close
        </button>

        <button
          className={`flex-1 py-2 rounded text-white ${
            cart.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 cursor-pointer active:bg-green-700"
          }`}
          disabled={cart.length === 0}
          onClick={() => setOrderSummary(true)}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Card;
