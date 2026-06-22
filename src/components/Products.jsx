import React, { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { useNavigate } from "react-router-dom";
import { RingLoader } from "react-spinners";
import {
  AiOutlineSearch,
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineShoppingCart,
} from "react-icons/ai";

const Products = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const {
    products,
    loading,
    error,
    cartItems,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    category,
  } = useContext(ProductContext);

  const ActionButton = ({ product }) => {
    const exist = cartItems.find((item) => item.id === product.id);

    if (exist) {
      return (
        <div className="flex items-center justify-between backdrop-blur-md border rounded-lg h-10 w-full px-2 shadow-sm transition-colors duration-200 bg-sky-200/60 dark:bg-sky-900/40 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100">
          <button
            onClick={() => decreaseQuantity(product.id)}
            className="w-8 h-8 flex items-center justify-center rounded bg-transparent transition-colors hover:bg-sky-300/60 dark:hover:bg-sky-800/60 text-sky-800 dark:text-sky-200"
          >
            <AiOutlineMinus size={16} />
          </button>

          <span className="font-semibold text-sm select-none text-sky-900 dark:text-sky-100">
            {exist.quantity}
          </span>

          <button
            onClick={() => increaseQuantity(product.id)}
            className="w-8 h-8 flex items-center justify-center rounded bg-transparent transition-colors hover:bg-sky-300/60 dark:hover:bg-sky-800/60 text-sky-800 dark:text-sky-200"
          >
            <AiOutlinePlus size={16} />
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={() => addToCart(product)}
        className="flex items-center justify-center gap-2 backdrop-blur-md border rounded-lg h-10 w-full font-medium shadow-sm hover:-translate-y-0.5 transition-all duration-200 bg-sky-200/70 dark:bg-sky-900/50 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100 hover:bg-sky-300/60 dark:hover:bg-sky-800/60"
      >
        <AiOutlineShoppingCart size={18} />
        Add to Cart
      </button>
    );
  };

  const filteredData = products
    ?.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))
    .filter((item) =>
      selectedCategory ? item.category?.name === selectedCategory : true,
    )
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price;
      if (sort === "desc") return b.price - a.price;
      return 0;
    });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 py-8 transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
        <RingLoader color="#2563EB" loading={loading} size={50} />
        <p className="text-sm font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
          Loading Catalog...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen py-8 transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
        <div className="px-6 py-4 rounded-lg border shadow-sm bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/50">
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            Error: {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* --- TOOLBAR --- */}
        <div className="p-4 rounded-2xl shadow-sm border mb-8 flex flex-col md:flex-row gap-4 items-center justify-between transition-colors duration-200 bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700">
          <div className="relative w-full md:w-96">
            <AiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>

          <div className="flex w-full md:w-auto gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 cursor-pointer appearance-none transition-colors duration-200 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">All Categories</option>
              {category?.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 cursor-pointer appearance-none transition-colors duration-200 bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Default Sorting</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* --- PRODUCT GRID --- */}
        {filteredData?.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredData.map((item) => {
              return (
                <div
                  key={item.id}
                  className="rounded-2xl shadow-sm border overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col group bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-black/40"
                >
                  {/* IMAGE AREA */}
                  <div className="w-full h-72 overflow-hidden relative bg-gray-100 dark:bg-gray-700">
                    <img
                      src={item.images?.[0]}
                      alt={item.title}
                      onClick={() => navigate(`/products/${item.id}`)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    />
                    <div className="absolute top-2 right-2 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold shadow-sm transition-colors duration-200 bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-200">
                      {item.category?.name}
                    </div>
                  </div>

                  {/* CONTENT AREA */}
                  <div className="p-5 flex flex-col flex-grow">
                    {/* FULL TITLE DISPLAY */}
                    <h2 className="text-lg font-bold mb-2 leading-snug transition-colors duration-200 text-gray-800 dark:text-white">
                      {item.title}
                    </h2>

                    <div className="mt-auto">
                      <h3 className="text-xl font-extrabold mb-4 transition-colors duration-200 text-gray-900 dark:text-gray-100">
                        ${item.price}
                      </h3>
                      <ActionButton product={item} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 rounded-3xl border border-dashed transition-colors duration-200 bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-colors duration-200 bg-gray-50 dark:bg-gray-900">
              <AiOutlineSearch className="text-3xl text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
              No products found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search or filter criteria.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSort("");
                setSelectedCategory("");
              }}
              className="mt-6 font-medium hover:underline text-blue-600 dark:text-blue-400"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
