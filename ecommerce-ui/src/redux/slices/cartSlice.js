import { createSlice } from "@reduxjs/toolkit";

const CART_KEY = "my_ecom_cart_v1";

const initialState = {
  items: JSON.parse(localStorage.getItem(CART_KEY) || "[]"),
};

const save = (items) => localStorage.setItem(CART_KEY, JSON.stringify(items));

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const { product, quantity = 1 } = action.payload;
      const idx = state.items.findIndex((i) => i.product.id === product.id);
      if (idx >= 0) {
        state.items[idx].quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
      save(state.items);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
      save(state.items);
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const idx = state.items.findIndex((i) => i.product.id === id);
      if (idx >= 0) {
        state.items[idx].quantity = quantity;
        if (state.items[idx].quantity <= 0) {
          state.items.splice(idx, 1);
        }
      }
      save(state.items);
    },
    clearCart(state) {
      state.items = [];
      save(state.items);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
