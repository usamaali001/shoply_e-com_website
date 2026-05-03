"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const SHIPPING_PRICE = 12;
const FREE_SHIPPING_THRESHOLD = 150;

type CheckoutFields = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
};

const initialFields: CheckoutFields = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
};

export default function CheckoutPage() {
  const items = useCart((state) => state.items);
  const totalPrice = useCart((state) => state.totalPrice());
  const clearCart = useCart((state) => state.clearCart);
  const [fields, setFields] = useState(initialFields);
  const [orderTotal, setOrderTotal] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_PRICE;
  const estimatedTotal = totalPrice + shipping;
  const isFormValid = useMemo(() => {
    return (
      fields.fullName.trim().length > 1 &&
      fields.email.includes("@") &&
      fields.phone.trim().length > 6 &&
      fields.address.trim().length > 8
    );
  }, [fields]);

  const updateField = (field: keyof CheckoutFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isFormValid || items.length === 0) {
      toast.error("Complete your details before placing the order");
      return;
    }

    setOrderTotal(estimatedTotal);
    setOrderPlaced(true);
    clearCart();
    toast.success("Demo order placed");
  };

  if (orderPlaced) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-primary/10 text-primary">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">
          Order confirmed
        </h1>
        <p className="mt-3 text-muted-foreground">
          Your demo order for {formatPrice(orderTotal)} has been placed.
        </p>
        <Button asChild className="mt-8">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
          Your cart is empty
        </h1>
        <p className="mt-3 text-text-secondary">
          Add products before starting checkout.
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
          Demo checkout
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Complete your order
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_320px]">
        <form
          className="space-y-5 rounded-xl border bg-surface p-5 shadow-soft"
          onSubmit={placeOrder}
        >
          <h2 className="text-xl font-semibold">Customer Information</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                value={fields.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                value={fields.email}
                onChange={(event) => updateField("email", event.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input
              id="phone"
              value={fields.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              autoComplete="tel"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Shipping address</Label>
            <Input
              id="address"
              value={fields.address}
              onChange={(event) => updateField("address", event.target.value)}
              autoComplete="street-address"
            />
          </div>

          <Button type="submit" className="w-full" disabled={!isFormValid}>
            Place Demo Order
          </Button>
          {!isFormValid && (
            <p className="text-center text-sm text-muted-foreground">
              Enter all customer details to continue.
            </p>
          )}
        </form>

        <div className="h-fit rounded-xl border bg-surface p-5 shadow-soft">
          <h2 className="text-xl font-semibold">Summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="border-t pt-3 text-base font-semibold">
              <div className="flex justify-between">
                <span>Estimated total</span>
                <span>{formatPrice(estimatedTotal)}</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Demo checkout. No payment will be collected.
          </p>
        </div>
      </div>
    </section>
  );
}
