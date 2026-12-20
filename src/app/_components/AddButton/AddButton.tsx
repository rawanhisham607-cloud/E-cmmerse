"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShopping } from "@/lib/redux/useShopping";

export default function AddButton({ productId }: { productId: string }) {
  const add = useShopping((state) => state.add);
  return (
    <Button
      variant="circle"
      size="icon"
      aria-label="Add to cart"
      onClick={() => add(productId)}
    >
      <Plus size={20} />
    </Button>
  );
}
