"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import { CartItem as CartItemType, useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/quantity-selector";

export function CartItem({ item }: { item: CartItemType }) {
  const addItem = useCart((state) => state.addItem);
  const decreaseItem = useCart((state) => state.decreaseItem);
  const removeItem = useCart((state) => state.removeItem);

  return (
    <div className="flex gap-4 rounded-xl border bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <h3 className="line-clamp-1 font-semibold">{item.title}</h3>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span>{formatPrice(item.price)}</span>
            {item.selectedSize && <span>Size {item.selectedSize}</span>}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <QuantitySelector
            value={item.quantity}
            onChange={(value) => {
              if (value > item.quantity) {
                addItem(item, { selectedSize: item.selectedSize });
              } else {
                decreaseItem(item.cartKey);
              }
            }}
          />

          <Button
            variant="ghost"
            size="icon"
            aria-label={`Remove ${item.title}`}
            onClick={() => removeItem(item.cartKey)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
