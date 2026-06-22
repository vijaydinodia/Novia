import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { RingLoader } from "react-spinners";

const Home = () => {
  const navigate = useNavigate();
  const { products, loading, error } = useContext(ProductContext);

  // Prev Arrow
  const SimplePrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute z-10 left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
      aria-label="Previous"
    >
      <AiOutlineArrowLeft size={20} />
    </button>
  );

  // Next Arrow
  const SimpleNextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute z-10 right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
      aria-label="Next"
    >
      <AiOutlineArrowRight size={20} />
    </button>
  );

  const settings = {
    dots: true,
    autoplay: true,
    autoplaySpeed: 4000,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
    nextArrow: <SimpleNextArrow />,
    prevArrow: <SimplePrevArrow />,
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <RingLoader color="#2563EB" loading={loading} size={50} />
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Loading Products...
        </p>
      </div>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="px-6 py-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50">
          <p className="text-sm font-medium text-red-600 dark:text-red-400">
            Error loading products: {error}
          </p>
        </div>
      </div>
    );
  }

  // Grab the products for the carousel
  const featuredProducts = products?.slice(13, 19) || [];

  return (
    <div className="w-full bg-gray-50 dark:bg-gray-900 min-h-screen pb-12 transition-colors duration-200">
      {/* --- CAROUSEL SECTION --- */}
      <div className="w-full max-w-7xl mx-auto pt-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-200">
          <Slider.default {...settings}>
            {featuredProducts.map((item, index) => {
              return (
                <div key={index} className="outline-none">
                  <div className="flex flex-col-reverse md:flex-row items-center justify-between p-8 md:p-16 gap-8">
                    {/* TEXT SIDE */}
                    <div className="flex-1 space-y-4 text-center md:text-left">
                      <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Featured Product
                      </h3>

                      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight line-clamp-2">
                        {item.title}
                      </h1>

                      <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg max-w-lg mx-auto md:mx-0 line-clamp-3">
                        {item.description}
                      </p>

                      <button
                        onClick={() => navigate(`/products/${item.id}`)}
                        className="mt-6 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 hover:shadow-md transition-all duration-200 cursor-pointer"
                      >
                        Shop Now
                        <AiOutlineArrowRight />
                      </button>
                    </div>

                    {/* IMAGE SIDE */}
                    <div className="flex-1 flex justify-center w-full">
                      <img
                        src={item.images[0]}
                        alt={item.title}
                        className="w-full max-w-[300px] md:max-w-[400px] h-[300px] md:h-[400px] object-cover rounded-xl shadow-lg"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider.default>
        </div>
      </div>

      {/* --- REST OF HOME PAGE --- */}
      <div className="flex justify-center mt-12">
        <button
          onClick={() => navigate("/products")}
          className="bg-white dark:bg-gray-900 border-2 border-blue-600 dark:border-blue-500 text-blue-600 dark:text-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors duration-200"
        >
          View All Products
        </button>
      </div>
    </div>
  );
};

export default Home;
