"use client";

import Link from "next/link";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import { CartItem } from "@/components/cart-item";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const items = useCart((state) => state.items);
  const totalPrice = useCart((state) => state.totalPrice());

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
          Your cart is empty
        </h1>
        <p className="mt-3 text-text-secondary">
          Add a few refined essentials before checkout.
        </p>
        <Button asChild className="mt-6">
          <Link href="/products">Browse Products</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
          Review order
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Cart</h1>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {items.map((item) => (
            <CartItem key={item.cartKey} item={item} />
          ))}
        </div>

        <div className="h-fit rounded-xl border bg-surface p-5 shadow-soft">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <div className="mt-5 flex justify-between">
            <span>Subtotal</span>
            <span className="font-bold">{formatPrice(totalPrice)}</span>
          </div>
          <div className="mt-3 flex justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span>{totalPrice >= 150 ? "Free" : formatPrice(12)}</span>
          </div>

          <Button asChild className="mt-6 w-full">
            <Link href="/checkout">Checkout</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
