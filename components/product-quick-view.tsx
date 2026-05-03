"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { QuantitySelector } from "@/components/quantity-selector";
import { SizeSelector } from "@/components/size-selector";
import { formatPrice } from "@/lib/utils";

export function ProductQuickView({
  product,
  open,
  onOpenChange,
}: {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const addItem = useCart((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] ?? "");

  useEffect(() => {
    setQuantity(1);
    setSelectedSize(product.sizes?.[0] ?? "");
  }, [product]);

  const addToCart = () => {
    addItem(product, {
      quantity,
      selectedSize: selectedSize || undefined,
    });
    toast.success("Added to cart");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl overflow-hidden bg-surface p-0 shadow-hover sm:max-w-3xl">
        <div className="grid md:grid-cols-[0.95fr_1.05fr]">
          <div className="relative aspect-square bg-muted md:aspect-auto">
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {product.category}
              </span>

              {product.rating && (
                <span className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-current text-yellow-500" />
                  {product.rating}
                  {product.reviewCount && (
                    <span className="text-muted-foreground">
                      ({product.reviewCount})
                    </span>
                  )}
                </span>
              )}
            </div>

            <DialogTitle className="text-2xl font-semibold tracking-tight">
              {product.title}
            </DialogTitle>
            <DialogDescription className="mt-3 leading-6">
              {product.description}
            </DialogDescription>

            <div className="mt-5 flex items-center gap-3">
              <p className="text-2xl font-semibold">
                {formatPrice(product.price)}
              </p>
              {product.originalPrice && (
                <p className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
            </div>

            {product.sizes && (
              <SizeSelector
                className="mt-6"
                sizes={product.sizes}
                value={selectedSize}
                onChange={setSelectedSize}
              />
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Quantity</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {product.stockStatus ?? "In stock"}
                </p>
              </div>
              <QuantitySelector value={quantity} onChange={setQuantity} />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button onClick={addToCart}>Add to Cart</Button>

              <Button asChild variant="outline" className="w-full">
                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => onOpenChange(false)}
                >
                  View Details
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
