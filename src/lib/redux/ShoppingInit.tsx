"use client";
import { useEffect } from "react";
import { useShopping } from "./useShopping";
export function ShoppingInit() {
  const hydrate = useShopping((state) => state.hydrate);
  useEffect(() => {
    hydrate();
  }, [hydrate]);
  return null;
}
