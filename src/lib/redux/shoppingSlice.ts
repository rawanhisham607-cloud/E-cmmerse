import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/lib/catalog";

export type ShoppingState = {
  cart: Record<string, number>;
  wish: Record<string, boolean>;
  compare: Product[];
  ready: boolean;
};

const initialState: ShoppingState = {
  cart: {},
  wish: {},
  compare: [],
  ready: false,
};

const shoppingSlice = createSlice({
  name: "shopping",
  initialState,
  reducers: {
    hydrateShopping(
      state,
      action: PayloadAction<Pick<ShoppingState, "cart" | "wish">>,
    ) {
      state.cart = action.payload.cart;
      state.wish = action.payload.wish;
      state.ready = true;
    },
    addItem(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const { id, quantity } = action.payload;
      state.cart[id] = (state.cart[id] || 0) + quantity;
    },
    updateQuantity(
      state,
      action: PayloadAction<{ id: string; quantity: number }>,
    ) {
      const { id, quantity } = action.payload;
      if (quantity <= 0) delete state.cart[id];
      else state.cart[id] = quantity;
    },
    toggleWish(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.wish[id]) delete state.wish[id];
      else state.wish[id] = true;
    },
    toggleComparison(state, action: PayloadAction<Product>) {
      const product = action.payload;
      const index = state.compare.findIndex((item) => item._id === product._id);
      if (index >= 0) state.compare.splice(index, 1);
      else if (state.compare.length < 4) state.compare.push(product);
    },
  },
});

export const {
  hydrateShopping,
  addItem,
  updateQuantity,
  toggleWish,
  toggleComparison,
} = shoppingSlice.actions;
export default shoppingSlice.reducer;
