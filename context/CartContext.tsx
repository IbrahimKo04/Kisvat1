
import React, { createContext, useReducer, useContext, useEffect, ReactNode } from 'react';
import { Product, CartItem, CartState, CartAction } from '../types';

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0), // remove if quantity is 0
      };
    case 'CLEAR_CART':
      return { items: [] };
    case 'SET_CART':
        return { items: action.payload };
    default:
      return state;
  }
};

const getInitialState = (): CartState => {
  try {
    const storedCart = localStorage.getItem('kiswatCart');
    if (storedCart) {
      return { items: JSON.parse(storedCart) };
    }
  } catch (error) {
    console.error("Could not parse cart from localStorage", error);
  }
  return { items: [] };
};


export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, getInitialState());

  useEffect(() => {
    try {
      localStorage.setItem('kiswatCart', JSON.stringify(state.items));
    } catch (error) {
      console.error("Could not save cart to localStorage", error);
    }
  }, [state.items]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
