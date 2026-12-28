import React, { createContext, useContext, useReducer, useEffect } from 'react';
import productsData from '../data/products.json';

// Initial state
const initialState = {
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
  searchQuery: '',
  products: productsData.products,
  categories: productsData.categories
};

// Actions
const ADD_TO_CART = 'ADD_TO_CART';
const REMOVE_FROM_CART = 'REMOVE_FROM_CART';
const UPDATE_CART_QUANTITY = 'UPDATE_CART_QUANTITY';
const ADD_TO_WISHLIST = 'ADD_TO_WISHLIST';
const REMOVE_FROM_WISHLIST = 'REMOVE_FROM_WISHLIST';
const SET_SEARCH_QUERY = 'SET_SEARCH_QUERY';

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ADD_TO_CART:
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    case REMOVE_FROM_CART:
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    case UPDATE_CART_QUANTITY:
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    case ADD_TO_WISHLIST:
      if (!state.wishlist.find(item => item.id === action.payload.id)) {
        return {
          ...state,
          wishlist: [...state.wishlist, action.payload]
        };
      }
      return state;
    case REMOVE_FROM_WISHLIST:
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      };
    case SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload
      };
    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Persist cart and wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  const addToCart = (product) => {
    dispatch({ type: ADD_TO_CART, payload: product });
  };

  const removeFromCart = (id) => {
    dispatch({ type: REMOVE_FROM_CART, payload: id });
  };

  const updateCartQuantity = (id, quantity) => {
    dispatch({ type: UPDATE_CART_QUANTITY, payload: { id, quantity } });
  };

  const addToWishlist = (product) => {
    dispatch({ type: ADD_TO_WISHLIST, payload: product });
  };

  const removeFromWishlist = (id) => {
    dispatch({ type: REMOVE_FROM_WISHLIST, payload: id });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: SET_SEARCH_QUERY, payload: query });
  };

  const getFilteredProducts = () => {
    if (!state.searchQuery) return [];
    const allProducts = Object.values(state.products).flat();
    return allProducts.filter(product =>
      product.name.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  };

  return (
    <AppContext.Provider value={{
      state,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      addToWishlist,
      removeFromWishlist,
      setSearchQuery,
      getFilteredProducts
    }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  return useContext(AppContext);
}