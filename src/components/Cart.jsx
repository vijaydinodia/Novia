import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import {
  AiOutlineShoppingCart,
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineDelete,
  AiOutlineArrowLeft,
} from "react-icons/ai";

const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalCartPrice,
  } = useContext(ProductContext);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/products")}
            className="p-2 bg-white dark:bg-gray-800 rounded-full text-sky-800 dark:text-sky-300 hover:bg-sky-50 dark:hover:bg-gray-700 hover:shadow-md transition-all border border-gray-200 dark:border-gray-700"
            aria-label="Go back"
          >
            <AiOutlineArrowLeft size={20} />
          </button>
          <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white transition-colors duration-200">
            Your Cart
          </h1>
          <span className="bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 py-1 px-3 rounded-full text-sm font-bold border border-sky-200 dark:border-sky-800 transition-colors duration-200">
            {cartItems.length} Items
          </span>
        </div>

        {cartItems.length === 0 ? (
          /* --- EMPTY CART STATE --- */
          <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-200">
            <div className="w-24 h-24 bg-gray-50 dark:bg-gray-900 rounded-full flex items-center justify-center mb-6 border border-gray-100 dark:border-gray-700 shadow-sm transition-colors duration-200">
              <AiOutlineShoppingCart className="text-5xl text-sky-300 dark:text-sky-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2 transition-colors duration-200">
              Your cart is empty
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 transition-colors duration-200">
              Looks like you haven't added anything yet.
            </p>
            <button
              onClick={() => navigate("/products")}
              className="bg-sky-600 dark:bg-sky-700 text-white px-8 py-3.5 rounded-xl font-semibold shadow-md shadow-sky-600/20 dark:shadow-none hover:bg-sky-700 dark:hover:bg-sky-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          /* --- CART CONTENT --- */
          <div className="flex flex-col lg:flex-row gap-8">
            {/* LEFT COLUMN: Cart Items */}
            <div className="flex-1 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-200">
              <div className="p-6 sm:p-8 flex flex-col gap-6">
                {cartItems.map((item) => {
                  return (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-gray-50/50 dark:bg-gray-700/30 rounded-2xl border border-gray-100 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/60 transition-colors"
                    >
                      {/* Product Image */}
                      <div className="w-full sm:w-32 h-32 shrink-0 bg-white rounded-xl overflow-hidden border border-gray-100 dark:border-gray-600">
                        <img
                          src={item.images?.[0]}
                          alt={item.title}
                          className="w-full h-full object-cover mix-blend-normal"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-white line-clamp-2 leading-snug mb-2 transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="text-xl font-extrabold text-sky-600 dark:text-sky-400 transition-colors duration-200">
                          ${item.price}
                        </p>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0 justify-center">
                        {/* Matching Products Quantity Controller */}
                        <div className="flex items-center justify-between bg-sky-200/60 dark:bg-sky-900/40 backdrop-blur-md border border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100 rounded-lg h-10 w-28 px-2 shadow-sm transition-colors duration-200">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="w-8 h-8 flex items-center justify-center rounded bg-transparent hover:bg-sky-300/60 dark:hover:bg-sky-800/60 transition-colors text-sky-800 dark:text-sky-200"
                          >
                            <AiOutlineMinus size={16} />
                          </button>

                          <span className="font-semibold text-sm select-none text-sky-900 dark:text-sky-100">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="w-8 h-8 flex items-center justify-center rounded bg-transparent hover:bg-sky-300/60 dark:hover:bg-sky-800/60 transition-colors text-sky-800 dark:text-sky-200"
                          >
                            <AiOutlinePlus size={16} />
                          </button>
                        </div>

                        {/* Square Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="h-10 w-10 flex items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 border border-red-200 dark:border-red-800/50 text-red-500 dark:text-red-400 transition-colors shadow-sm"
                          title="Remove item"
                        >
                          <AiOutlineDelete size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary */}
            <div className="w-full lg:w-96 shrink-0">
              <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm p-6 sm:p-8 sticky top-24 transition-colors duration-200">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 transition-colors duration-200">
                  Order Summary
                </h2>

                <div className="flex flex-col gap-4 text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-200">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-100">
                      ${totalCartPrice}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-semibold text-sky-600 dark:text-sky-400">
                      Free
                    </span>
                  </div>
                  <div className="h-px bg-gray-200 dark:bg-gray-700 w-full my-2 transition-colors duration-200"></div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-800 dark:text-white">
                      Total
                    </span>
                    <span className="text-3xl font-extrabold text-sky-600 dark:text-sky-400 transition-colors duration-200">
                      ${totalCartPrice}
                    </span>
                  </div>
                </div>

                <button className="w-full bg-sky-600 dark:bg-sky-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-sky-600/20 dark:shadow-none hover:bg-sky-700 dark:hover:bg-sky-600 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  Proceed to Checkout
                </button>

                <button
                  onClick={() => navigate("/products")}
                  className="w-full mt-4 text-sky-700 dark:text-sky-400 font-semibold py-2 hover:text-sky-800 dark:hover:text-sky-300 transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
