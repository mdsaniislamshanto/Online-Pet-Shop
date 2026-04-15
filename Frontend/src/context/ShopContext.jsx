import { createContext, useEffect, useState } from "react";
//import { products as initialProducts } from "../assets/assets";

import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import axios from 'axios'


export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {
  const currency = 'BDT- ';
  const delivery_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  console.log('Backend URL:', backendUrl);

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [token, setToken] = useState('');



  const addToCart = async (itemId, size) => {

    if (!size) {
      toast.error('Select Product Size');
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      }
      else {
        cartData[itemId][size] = 1;
      }

    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;

    }

    setCartItems(cartData);


    if (token) {
      try {

        await axios.post(backendUrl + '/api/cart/add', { itemId, size }, { headers: { token } })

      } catch (error) {
        console.log(error)
        toast.error(error.message)
      }

    }
  };



  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        try {
          if (cartItems[itemId][size] > 0) {
            totalCount += cartItems[itemId][size];
          }
        } catch (error) {
          console.error(error);
        }
      }
    }
    return totalCount;
  };



  const updateQuantity = async (itemId, size, quantity) => {

    let cartData = structuredClone(cartItems);

    cartData[itemId][size] = quantity;

    setCartItems(cartData);

    if (token) {

      try {

        await axios.post(backendUrl + '/api/cart/update', { itemId, size, quantity }, { headers: { token } })

      } catch (error) {
        console.log(error)
        toast.error(error.message)

      }

    }

  }

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const items in cartItems) {
      let itemInfo = products.find((product) => product._id === items);
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0)
            totalAmount += itemInfo.price * cartItems[items][item]
        } catch (error) {

        }
      }
    }
    return totalAmount;
  }

  useEffect(() => {
    console.log("Cart Items Updated:", cartItems);
  }, [cartItems]);


  const getProductsData = async () => {
    try {
      const res = await axios.get(backendUrl + '/api/product/list');

      console.log("Fetched products:", res.data);
      if (res.data.success) {
        setProducts(res.data.products);
        console.log("Products set in state:", res.data.products);
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  }


  const getUserCart = async (token) => {

    try {
      const response = await axios.post(backendUrl + '/api/cart/get', {}, {headers:{token}})
      if (response.data.success) {
        setCartItems(response.data.cartData)
      }

    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }

  }


  useEffect(() => {
    getProductsData()
  }, [])


  useEffect(() => {
    if (!token && localStorage.getItem('token')) {
      setToken(localStorage.getItem('token'))
      getUserCart(localStorage.getItem('token'))
    }
  }, [])


  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    getProductsData,
    setToken, token,
    setCartItems

  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
