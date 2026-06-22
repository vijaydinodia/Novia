import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-10 pb-6 mt-auto transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 text-center md:text-left">
          {/* Left Side: Brand, Address, and Links */}
          <div>
            <Link
              to="/"
              className="text-3xl font-extrabold text-blue-600 dark:text-blue-500 tracking-tight transition-colors duration-200"
            >
              Novia
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1 font-medium transition-colors duration-200">
              Jaipur, Rajasthan, India
            </p>

            {/* A few quick options */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-5 text-sm text-gray-600 dark:text-gray-300 font-medium">
              <Link
                to="/"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/products"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Products
              </Link>
              <Link
                to="/cart"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Cart
              </Link>
              <Link
                to="/login"
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Right Side: Newsletter */}
          <div className="w-full max-w-sm">
            <h3 className="text-gray-800 dark:text-white font-bold text-sm mb-3 transition-colors duration-200">
              Subscribe to our newsletter
            </h3>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-500/50 focus:border-blue-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all text-sm"
                required
              />
              <button
                type="submit"
                className="bg-blue-600 dark:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold shadow-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-400 dark:text-gray-500 transition-colors duration-200">
          © {new Date().getFullYear()} Novia All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
