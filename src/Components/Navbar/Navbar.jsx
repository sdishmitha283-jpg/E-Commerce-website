import React from "react";
import Logo from "../../assets/Logo.png";
import { IoSearch } from "react-icons/io5";
import { GoHeartFill } from "react-icons/go";
import { RiShoppingBag4Fill } from "react-icons/ri";

const Navbar = ({
  handleScroll,
  setSearchTerm,
  isScrolled,
  handlePanel,
  totalItem,
  wishlist,
}) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg shadow-black/10"
          : "bg-white/10 backdrop-blur-md"
      }`}
    >
      <nav className="max-w-[1400px] h-[10vh] mx-auto flex items-center justify-between px-6">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Logo"
            className="w-14 h-14 object-contain rounded-full"
          />
          <span className="text-green-800 font-bold text-xl tracking-wide hidden md:block">
            ShopEase
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex items-center border-2 border-green-700 rounded-full overflow-hidden bg-white w-64 md:w-96 shadow-sm">
          <input
            type="search"
            placeholder="Search products..."
            autoComplete="off"
            className="flex-1 px-4 py-2 outline-none text-zinc-800 text-sm"
            onFocus={handleScroll}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-green-700 hover:bg-green-800 transition-colors rounded-full mr-1 text-white px-4 py-2 flex items-center justify-center">
            <IoSearch />
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-2xl mr-2">
          {/* Wishlist */}
          <button
            className="relative hover:scale-110 transition-transform text-zinc-600 hover:text-red-500"
            onClick={() => handlePanel("wishlist")}
            title="Wishlist"
          >
            <GoHeartFill />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            className="relative hover:scale-110 transition-transform text-zinc-600 hover:text-green-700"
            onClick={() => handlePanel("card")}
            title="Cart"
          >
            <RiShoppingBag4Fill />
            {totalItem > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-700 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {totalItem}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
