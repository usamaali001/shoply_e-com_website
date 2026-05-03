"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { CartItem } from "@/components/cart-item";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 150;

export function CartDrawer() {
  const isOpen = useCart((state) => state.isOpen);
  const openCart = useCart((state) => state.openCart);
  const closeCart = useCart((state) => state.closeCart);
  const items = useCart((state) => state.items);
  const totalItems = useCart((state) => state.totalItems());
  const totalPrice = useCart((state) => state.totalPrice());
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - totalPrice,
  );
  const shippingProgress = Math.min(
    100,
    (totalPrice / FREE_SHIPPING_THRESHOLD) * 100,
  );

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <SheetContent side="right" className="w-full max-w-md gap-0 p-0">
        <SheetHeader className="border-b p-5 pr-12">
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {totalItems > 0
              ? `${totalItems} ${totalItems === 1 ? "item" : "items"} selected`
              : "Your selected pieces will appear here."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="grid h-full min-h-[24rem] place-items-center text-center">
              <div>
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <ShoppingBag className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">
                  Your cart is empty
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Add refined essentials to start your order.
                </p>
                <SheetClose asChild>
                  <Button asChild className="mt-5">
                    <Link href="/products">Browse Products</Link>
                  </Button>
                </SheetClose>
              </div>
            </div>
          ) : (
            items.map((item) => <CartItem key={item.cartKey} item={item} />)
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="border-t p-5">
            <div className="w-full space-y-4">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {remainingForFreeShipping === 0
                      ? "Free shipping unlocked"
                      : `${formatPrice(remainingForFreeShipping)} to free shipping`}
                  </span>
                  <span>{formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>

              <SheetClose asChild>
                <Button asChild className="w-full">
                  <Link href="/checkout">Checkout</Link>
                </Button>
              </SheetClose>

              <SheetClose asChild>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/cart">
                    View Cart
                  </Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
