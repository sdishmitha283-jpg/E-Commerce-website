import React from "react";
import { FaMinus, FaPlus, FaTrash, FaTimes } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";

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
    <>
      {/* Overlay */}
      {activePanel === "card" && (
        <div
          className="fixed inset-0 bg-black/30 z-30 backdrop-blur-sm"
          onClick={handleClose}
        />
      )}

      <div
        className={`flex flex-col justify-between gap-5 bg-white fixed right-0 top-0 h-full w-[420px] z-40 border-l border-zinc-200 shadow-2xl py-0 transform transition-transform duration-300
        ${activePanel === "card" ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-100 bg-green-50">
          <div className="flex items-center gap-3">
            <RiShoppingBag4Fill className="text-green-700 text-2xl" />
            <h3 className="text-xl font-bold text-zinc-800">Your Cart</h3>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-zinc-200 hover:bg-zinc-300 flex items-center justify-center text-zinc-600 transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 flex flex-col gap-0 overflow-y-auto scroll">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 gap-4">
              <RiShoppingBag4Fill className="text-6xl text-zinc-200" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <p className="text-sm text-zinc-400">Add items to get started!</p>
            </div>
          ) : (
            cart.map((product) => (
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
                      onClick={() => removeItem(product)}
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>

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

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 bg-zinc-100 rounded-full px-2 py-1">
                      <button
                        className="w-6 h-6 bg-green-600 hover:bg-green-700 rounded-full text-white flex justify-center items-center text-xs cursor-pointer transition-colors"
                        onClick={() => quantityDecrement(product.id)}
                      >
                        <FaMinus />
                      </button>

                      <span className="font-bold text-sm text-zinc-800 min-w-[16px] text-center">
                        {product.quantity}
                      </span>

                      <button
                        className="w-6 h-6 bg-green-600 hover:bg-green-700 rounded-full text-white flex justify-center items-center text-xs cursor-pointer transition-colors"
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

        {/* Totals & Checkout */}
        <div className="border-t border-zinc-100 bg-white">
          <div className="px-6 pt-4 pb-2 space-y-2">
            <div className="flex justify-between text-zinc-600 text-sm">
              <span>Subtotal</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-zinc-600 text-sm">
              <span>Shipping</span>
              <span className="font-medium">${shippingFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-green-700 font-bold text-base border-t border-zinc-100 pt-2">
              <span>Order Total</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3 px-6 pb-6 pt-3">
            <button
              className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold py-3 rounded-xl cursor-pointer transition-colors"
              onClick={handleClose}
            >
              Continue Shopping
            </button>

            <button
              className={`flex-1 py-3 rounded-xl text-white font-semibold transition-all ${
                cart.length === 0
                  ? "bg-zinc-300 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 cursor-pointer shadow-lg hover:shadow-green-500/30"
              }`}
              disabled={cart.length === 0}
              onClick={() => {
                setOrderSummary(true);
                handleClose();
              }}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card;
