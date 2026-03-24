import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../Navbar/Navbar";
import Banner from "../Banner/Banner";
import Product from "../Product/Product";
import Card from "../Card/Card";
import Wishlist from "../Wishlist/Wishlist";
import OrderSummary from "../OrderSummary/OrderSummary";
import OrderPlace from "../OrderPlace/OrderPlace";
import Footer from "../Footer/Footer";
import { FaArrowUp } from "react-icons/fa";

// ─── Toast Notification Component ───────────────────────────────────────────
const Toast = ({ toasts }) => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-9999 flex flex-col gap-2 items-center pointer-events-none">
    {toasts.map((t) => (
      <div
        key={t.id}
        className={`px-5 py-3 rounded-xl text-white text-sm font-medium shadow-xl flex items-center gap-2 animate-bounce-in
          ${t.type === "error" ? "bg-red-500" : t.type === "warn" ? "bg-yellow-500" : "bg-green-600"}`}
      >
        <span>{t.icon}</span>
        <span>{t.message}</span>
      </div>
    ))}
  </div>
);

// ─── Main Home Component ─────────────────────────────────────────────────────
const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [orderSummary, setOrderSummary] = useState(false);
  const [orderPlace, setOrderPlace] = useState(false);
  const [toasts, setToasts] = useState([]);

  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem("wishlist");
    return stored ? JSON.parse(stored) : [];
  });

  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const totalItem = cart.reduce((acc, item) => acc + item.quantity, 0);
  const shippingFee = totalItem * 2;
  const orderTotal = subtotal + shippingFee;

  // ── Toast Helper ────────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = "success", icon = "✓") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, icon }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      3000,
    );
  }, []);

  // ── Scroll listeners ────────────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Persist to localStorage ─────────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [cart, wishlist]);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleScroll = () => {
    const section = document.getElementById("product-section");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handlePanel = (tabName) => {
    setActivePanel((prev) => (prev === tabName ? null : tabName));
  };

  const handleClose = () => setActivePanel(null);

  const removeItem = (product) => {
    setCart(cart.filter((item) => item.id !== product.id));
    showToast(`${product.name} removed from cart`, "error", "🗑️");
  };

  const quantityDecrement = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  };

  const quantityIncrement = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  const addToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id);
    if (alreadyAdded) {
      showToast("Already in your cart!", "warn", "⚠️");
      return;
    }
    setCart([...cart, { ...product, quantity: 1 }]);
    showToast(`${product.name} added to cart!`, "success", "🛍️");
  };

  const addToWishlist = (product) => {
    const isInWishlist = wishlist.some((item) => item.id === product.id);
    if (isInWishlist) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
      showToast(`Removed from wishlist`, "error", "💔");
    } else {
      const addDate = new Date().toLocaleDateString("en-GB");
      setWishlist([...wishlist, { ...product, addDate }]);
      showToast(`${product.name} added to wishlist!`, "success", "❤️");
    }
  };

  const removeFromWishlist = (product) => {
    setWishlist(wishlist.filter((item) => item.id !== product.id));
    showToast(`Removed from wishlist`, "error", "💔");
  };

  const clearWishlist = () => {
    setWishlist([]);
    showToast("Wishlist cleared", "warn", "🗑️");
  };

  return (
    <div className="bg-zinc-50 min-h-screen">
      {/* Toast Notifications */}
      <Toast toasts={toasts} />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-green-500/40 flex items-center justify-center transition-all hover:scale-110"
          title="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      <Navbar
        handleScroll={handleScroll}
        setSearchTerm={setSearchTerm}
        isScrolled={isScrolled}
        handlePanel={handlePanel}
        totalItem={totalItem}
        wishlist={wishlist}
      />

      <Banner handleScroll={handleScroll} />

      <Product
        searchTerm={searchTerm}
        addToCart={addToCart}
        addToWishlist={addToWishlist}
        wishlist={wishlist}
      />

      <Footer />

      <Card
        activePanel={activePanel}
        handleClose={handleClose}
        cart={cart}
        removeItem={removeItem}
        quantityIncrement={quantityIncrement}
        quantityDecrement={quantityDecrement}
        subtotal={subtotal}
        shippingFee={shippingFee}
        orderTotal={orderTotal}
        setOrderSummary={setOrderSummary}
      />

      <Wishlist
        activePanel={activePanel}
        handleClose={handleClose}
        wishlist={wishlist}
        addToCart={addToCart}
        clearWishlist={clearWishlist}
        removeFromWishlist={removeFromWishlist}
      />

      {orderSummary && (
        <OrderSummary
          cart={cart}
          subtotal={subtotal}
          shippingFee={shippingFee}
          orderTotal={orderTotal}
          setOrderPlace={setOrderPlace}
          setOrderSummary={setOrderSummary}
          setCart={setCart}
        />
      )}

      {orderPlace && <OrderPlace setOrderPlace={setOrderPlace} />}
    </div>
  );
};

export default Home;
