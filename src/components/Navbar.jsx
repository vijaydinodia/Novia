import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiHome,
  FiShoppingBag,
  FiUserPlus,
  FiLogIn,
  FiLogOut,
  FiShoppingCart,
  FiUser,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { ProductContext } from "../context/ProductContext";
import useTheme from "./useTheme";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;

  const { cartItems } = useContext(ProductContext);

  // Initialize the theme hook
  const { theme, toggleTheme } = useTheme();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  // Check Local Storage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token === "login" && storedUser) {
      setIsLoggedIn(true);
      const parsedUser = JSON.parse(storedUser);
      setUserName(parsedUser.name);
    } else {
      // Clear the state if no token is found!
      setIsLoggedIn(false);
      setUserName("");
    }
  }, [location.pathname]);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserName("");
    navigate("/");
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/*  Logo / Brand Name */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-2xl font-bold text-blue-600 dark:text-blue-500 tracking-tight"
            >
              Novia
            </Link>
          </div>

          {/* Center Navigation Links */}
          <div className="flex space-x-4 sm:space-x-8 ml-4 sm:ml-8 mr-auto">
            <Link
              to="/"
              className={`flex items-center gap-1.5 sm:gap-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                isActive("/")
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <FiHome className="text-lg" />
              <span className="hidden sm:inline">Home</span>{" "}
            </Link>

            <Link
              to="/products"
              className={`flex items-center gap-1.5 sm:gap-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                isActive("/products")
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <FiShoppingBag className="text-lg" />
              <span>Products</span>
            </Link>
          </div>

          {/* Right Side Actions (Auth, Theme & Cart) */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
              title="Toggle Dark/Light Mode"
            >
              {theme === "dark" ? (
                <FiSun className="text-xl" />
              ) : (
                <FiMoon className="text-xl" />
              )}
            </button>

            {isLoggedIn ? (
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <FiUser className="text-lg text-blue-600 dark:text-blue-400" />
                  <span className="hidden sm:block truncate max-w-[100px]">
                    Hi, {userName}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 sm:gap-2 text-sm font-medium text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <FiLogOut className="text-lg" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 sm:space-x-4">
                <Link
                  to="/login"
                  className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <FiLogIn className="text-lg" /> Login
                </Link>

                <Link
                  to="/signup"
                  className="flex items-center gap-2 text-sm font-medium bg-blue-600 text-white px-3 sm:px-4 py-2 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all duration-200"
                >
                  <FiUserPlus className="text-lg" />
                  <span className="hidden sm:inline">Sign Up</span>
                </Link>
              </div>
            )}

            {/* Vertical Divider */}
            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1 sm:mx-2 hidden sm:block"></div>

            {/* Cart Icon with Badge */}
            <Link
              to="/cart"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-transform duration-200 hover:scale-110 relative ml-2"
            >
              <FiShoppingCart className="text-2xl" />

              {/* Red Notification Badge */}
              <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-white dark:border-gray-900">
                {cartItems?.length || 0}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
