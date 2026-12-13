import { createContext, useContext, useReducer, useEffect } from "react";

const STORAGE_KEY = "product-explorer-cart";
const CartContext = createContext(null);

/**
 * Reducer: a pure function (state, action) => newState.
 * State shape: { items: [{ id, title, price, thumbnail, quantity }] }
 */
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find((i) => i.id === action.payload.id);
      if (exists) {
        // already in cart -> just increase quantity
        return {
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + (action.payload.quantity || 1) }
              : i
          ),
        };
      }
      return {
        items: [
          ...state.items,
          { ...action.payload, quantity: action.payload.quantity || 1 },
        ],
      };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.payload) };

    case "UPDATE_QTY": {
      const { id, quantity } = action.payload;
      if (quantity < 1) {
        // quantity dropped below 1 -> remove the item
        return { items: state.items.filter((i) => i.id !== id) };
      }
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      };
    }
    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
}

/** Lazy initializer: runs ONCE on first render, reads saved cart from localStorage. */
function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    /* corrupted data -> fall through to empty cart */
  }
  return { items: [] };
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialState);

  // Persistence: save to localStorage every time the cart changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Derived values (calculated, not stored)
  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // Helper functions that wrap dispatch so components stay simple
  const addToCart = (product, quantity = 1) =>
    dispatch({
      type: "ADD",
      payload: {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity,
      },
    });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", payload: id });
  const updateQuantity = (id, quantity) =>
    dispatch({ type: "UPDATE_QTY", payload: { id, quantity } });
  const clearCart = () => dispatch({ type: "CLEAR" });

  const value = {
    items: state.items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Custom hook so components can write `useCart()` instead of useContext(CartContext). */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
