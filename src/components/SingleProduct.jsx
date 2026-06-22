import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ProductContext } from "../context/ProductContext";
import { RingLoader } from "react-spinners";
import {
  AiOutlineArrowLeft,
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineShoppingCart,
} from "react-icons/ai";

const SingleProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { cartItems, addToCart, increaseQuantity, decreaseQuantity } =
    useContext(ProductContext);

  const fetchProduct = async (id) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://api.escuelajs.co/api/v1/products/${id}`,
      );
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct(id);
    window.scrollTo(0, 0);
  }, [id]);

  const ActionButton = ({ product }) => {
    const exist = cartItems.find((item) => item.id === product.id);

    if (exist) {
      return (
        <div className="flex items-center justify-between bg-blue-600 dark:bg-blue-700 text-white rounded-xl h-12 w-full sm:w-40 px-2 shadow-md shadow-blue-600/20 dark:shadow-none transition-colors duration-200">
          <button
            onClick={() => decreaseQuantity(product.id)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors focus:outline-none"
          >
            <AiOutlineMinus size={18} />
          </button>
          <span className="font-semibold text-lg w-8 text-center select-none">
            {exist.quantity}
          </span>
          <button
            onClick={() => increaseQuantity(product.id)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors focus:outline-none"
          >
            <AiOutlinePlus size={18} />
          </button>
        </div>
      );
    }

    return (
      <button
        onClick={() => addToCart(product)}
        className="flex items-center justify-center gap-2 bg-blue-600 dark:bg-blue-700 text-white rounded-xl h-12 w-full sm:w-40 font-semibold shadow-md shadow-blue-600/20 dark:shadow-none hover:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
      >
        <AiOutlineShoppingCart size={20} />
        Add to Cart
      </button>
    );
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-200">
        <RingLoader color="#2563EB" loading={loading} size={50} />
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Loading Details...
        </p>
      </div>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-200">
        <div className="px-6 py-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 shadow-sm transition-colors duration-200">
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            Error loading product: {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-8 lg:px-12 transition-colors duration-200">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium mb-8 transition-colors group w-fit"
        >
          <AiOutlineArrowLeft
            className="group-hover:-translate-x-1 transition-transform"
            size={20}
          />
          Back
        </button>

        {/* Product Container */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col lg:flex-row min-h-[500px] transition-colors duration-200">
          <div className="w-full lg:w-1/2 relative min-h-[350px] lg:min-h-auto overflow-hidden bg-gray-100 dark:bg-gray-700">
            <img
              src={product?.images[0]}
              alt={product?.title}
              className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>

          {/* Details Section */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-gray-800 z-10 transition-colors duration-200">
            <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">
              {product?.category?.name || "Product"}
            </h3>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4 transition-colors duration-200">
              {product?.title}
            </h1>

            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 transition-colors duration-200">
              ${product?.price}
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-10 border-t border-gray-100 dark:border-gray-700 pt-6 transition-colors duration-200">
              {product?.description}
            </p>

            <div className="mt-auto pt-4">
              <ActionButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
