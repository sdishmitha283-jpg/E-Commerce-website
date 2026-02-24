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
      className={`fixed top-0 left-0 right-0 shadow-md hover:shadow-[0_10px_60px_rgba(0,13,9,1)] z-50 ${
        isScrolled ? "shadow-lg bg-white" : "bg-transparent"
      }`}
    >
      <nav className="max-w-300 h-[10vh] mx-auto flex items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={Logo}
            alt="Logo"
            className="w-16 h-16 object-contain rounded-full ml-10"
          />
        </div>

        {/* Search Bar */}
        <div className="flex items-center border-2 border-green-800 rounded-full overflow-hidden bg-white w-75 md:w-100">
          <input
            type="search"
            placeholder="Search products..."
            autoComplete="off"
            className="flex-1 px-4 py-2 outline-none"
            onFocus={handleScroll}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-green-800 rounded-full mr-2 text-white px-4 py-2 flex items-center justify-center">
            <IoSearch />
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-2xl mr-10">
          {/* Wishlist */}
          <button
            className="relative hover:scale-110 transition text-black"
            onClick={() => handlePanel("wishlist")}
          >
            <GoHeartFill />

            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            className="relative hover:scale-110 transition text-black"
            onClick={() => handlePanel("card")}
          >
            <RiShoppingBag4Fill />
            {totalItem > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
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
