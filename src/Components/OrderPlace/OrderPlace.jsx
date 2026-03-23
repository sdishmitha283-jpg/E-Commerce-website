import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const OrderPlace = ({ setOrderPlace }) => {
  return (
    <section className="flex justify-center items-center bg-black/60 backdrop-blur-sm fixed inset-0 z-50 px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl border border-zinc-100 text-center overflow-hidden">
        {/* Green top bar */}
        <div className="bg-green-600 h-2 w-full" />

        <div className="px-8 py-10">
          {/* Checkmark Icon */}
          <div className="flex justify-center mb-5">
            <FaCheckCircle className="text-green-500 text-7xl" />
          </div>

          <h2 className="text-2xl font-bold text-zinc-800 mb-2">
            Order Placed! 🎉
          </h2>
          <p className="text-zinc-500 text-sm mb-6">
            Thank you for your purchase! Your order is being processed and will
            be delivered soon.
          </p>

          <div className="bg-green-50 border border-green-100 rounded-xl px-5 py-3 mb-6 text-sm text-green-700 font-medium">
            📦 Estimated delivery: 3–5 business days
          </div>

          <button
            className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-semibold py-3 rounded-xl cursor-pointer transition-colors shadow-lg hover:shadow-green-500/30"
            onClick={() => setOrderPlace(false)}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </section>
  );
};

export default OrderPlace;