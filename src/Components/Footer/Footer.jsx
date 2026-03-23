import React from "react";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { GoHeartFill } from "react-icons/go";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-400 mt-16">
      <div className="max-w-[1200px] mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <RiShoppingBag4Fill className="text-green-500 text-2xl" />
              <span className="text-white font-bold text-xl">ShopEase</span>
            </div>
            <p className="text-sm leading-relaxed">
              Your one-stop fashion destination. Quality clothing for Men, Women & Kids at unbeatable prices.
            </p>
            <div className="flex gap-4 mt-5 text-xl">
              <FaFacebook className="hover:text-blue-500 cursor-pointer transition-colors" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer transition-colors" />
              <FaTwitter className="hover:text-sky-400 cursor-pointer transition-colors" />
              <FaYoutube className="hover:text-red-500 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "Men", "Women", "Kids", "New Arrivals", "On Sale"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-green-500 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm">
              {["FAQ", "Shipping Policy", "Returns & Exchange", "Track Order", "Contact Us"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-green-500 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <GoHeartFill className="text-red-500" /> for fashion lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
