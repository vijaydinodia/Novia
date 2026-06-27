import { createContext, useEffect, useState } from "react";
import axios from "axios";

// create context
export const ProductContext = createContext();


// Provider context
export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cartItems")) || [],
  );
  const [category, setCategory] = useState([]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // fetch Products
  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://api.escuelajs.co/api/v1/products?offset=0&limit=48",
      );
      setProducts(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // run once when app loads
  useEffect(() => {
    getProducts();
    window.scrollTo(0,0)
  }, []);

  // ADD TO CART
  const addToCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // REMOVE FROM CART
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    const exist = cartItems.find((item) => item.id === id);

    if (!exist) return;

    if (exist.quantity > 1) {
      setCartItems(
        cartItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        ),
      );
    } else {
      setCartItems(cartItems.filter((item) => item.id !== id));
    }
  };

  // CATEGORY FILTER
  useEffect(() => {
    const uniqueCategories = [
      ...new Set(products?.map((item) => item?.category?.name)),
    ];
    setCategory(uniqueCategories);
  }, [products]);

  // TOTAL PRICE
  const totalCartPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalCartPrice,
        category,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
