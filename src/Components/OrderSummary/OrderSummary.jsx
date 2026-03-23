import React from "react";

const OrderSummary = ({
  cart,
  subtotal,
  shippingFee,
  orderTotal,
  setOrderPlace,
  setOrderSummary,
  setCart,
}) => {
  const handlePlaceOrder = () => {
    setOrderSummary(false);
    setOrderPlace(true);
    setCart([]);
  };

  return (
    <section className="flex justify-center items-center bg-black/60 backdrop-blur-sm fixed inset-0 z-50 px-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden animate-fade-in">
        {/* Header */}
        <div className="bg-green-600 px-8 py-5 text-center">
          <h2 className="text-2xl text-white font-bold tracking-wide">
            🧾 Order Summary
          </h2>
        </div>

        {/* Items */}
        <div className="px-8 py-5 max-h-64 overflow-y-auto scroll">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b border-zinc-100 py-2.5"
            >
              <span className="text-zinc-700 text-sm">
                {item.name}{" "}
                <span className="text-zinc-400 text-xs">(×{item.quantity})</span>
              </span>
              <span className="text-zinc-800 font-semibold text-sm">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="px-8 py-4 bg-zinc-50 space-y-2">
          <div className="flex justify-between text-zinc-600 text-sm">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-zinc-600 text-sm">
            <span>Shipping & Handling</span>
            <span>${shippingFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-green-700 font-bold text-base border-t border-zinc-200 pt-3">
            <span>Order Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 px-8 py-5">
          <button
            className="flex-1 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold py-3 rounded-xl cursor-pointer transition-colors"
            onClick={() => setOrderSummary(false)}
          >
            Cancel
          </button>
          <button
            className="flex-1 bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors shadow-lg hover:shadow-green-500/30"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </section>
  );
};

export default OrderSummary;
