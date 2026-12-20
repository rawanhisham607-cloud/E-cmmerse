"use client";

import { useMemo } from "react";
import { shallowEqual, useSelector, useStore } from "react-redux";
import { toast } from "sonner";
import type { Product } from "@/lib/catalog";
import {
  addItem,
  hydrateShopping,
  toggleComparison,
  toggleWish,
  updateQuantity,
  type ShoppingState,
} from "./shoppingSlice";
import type { AppStore, RootState } from "./store";

type ShoppingApi = ShoppingState & {
  hydrate: () => void;
  add: (id: string, quantity?: number) => void;
  quantity: (id: string, quantity: number) => void;
  toggle: (id: string) => void;
  toggleCompare: (product: Product) => void;
};
const useAppStore = useStore.withTypes<AppStore>();

function readCookie<T>(name: string, fallback: T): T {
  try {
    const cookie = document.cookie
      .split("; ")
      .find((value) => value.startsWith(name + "="));
    return cookie
      ? (JSON.parse(decodeURIComponent(cookie.slice(name.length + 1))) as T)
      : fallback;
  } catch {
    return fallback;
  }
}

function writeCookie(name: string, value: object) {
  document.cookie =
    name +
    "=" +
    encodeURIComponent(JSON.stringify(value)) +
    "; Path=/; SameSite=Lax";
}

export function useShopping(): ShoppingApi;
export function useShopping<T>(selector: (state: ShoppingApi) => T): T;
export function useShopping<T>(
  selector?: (state: ShoppingApi) => T,
): T | ShoppingApi {
  const store = useAppStore();
  const actions = useMemo(() => {
    const save = () => {
      const { cart, wish } = store.getState().shopping;
      writeCookie("fc_guest_cart", cart);
      writeCookie("fc_guest_wishlist", wish);
    };
    return {
      hydrate: () => {
        if (store.getState().shopping.ready) return;
        store.dispatch(
          hydrateShopping({
            cart: readCookie("fc_guest_cart", {}),
            wish: readCookie("fc_guest_wishlist", {}),
          }),
        );
      },
      add: (id: string, quantity = 1) => {
        store.dispatch(addItem({ id, quantity }));
        save();
        toast.success("Added to cart");
      },
      quantity: (id: string, quantity: number) => {
        store.dispatch(updateQuantity({ id, quantity }));
        save();
        if (quantity <= 0) toast("Removed from cart");
      },
      toggle: (id: string) => {
        const wasSaved = Boolean(store.getState().shopping.wish[id]);
        store.dispatch(toggleWish(id));
        save();
        toast(wasSaved ? "Removed from wishlist" : "Saved to wishlist");
      },
      toggleCompare: (product: Product) => {
        const list = store.getState().shopping.compare;
        const selected = list.some((item) => item._id === product._id);
        if (!selected && list.length >= 4) {
          toast("Compare up to 4 products");
          return;
        }
        store.dispatch(toggleComparison(product));
        toast(selected ? "Removed from comparison" : "Added to comparison");
      },
    };
  }, [store]);
  return useSelector((root: RootState) => {
    const api = { ...root.shopping, ...actions };
    return selector ? selector(api) : api;
  }, shallowEqual);
}
