"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductQuickView } from "@/components/product-quick-view";

function getSalePercentage(product: Product) {
  if (!product.originalPrice) return null;

  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );
}

export function ProductCard({
  product,
  delay = 0,
}: {
  product: Product;
  delay?: number;
}) {
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const addItem = useCart((state) => state.addItem);
  const salePercentage = getSalePercentage(product);
  const needsSelection = Boolean(product.sizes?.length);

  const handleAdd = () => {
    if (needsSelection) {
      setQuickViewOpen(true);
      return;
    }

    addItem(product);
    toast.success("Added to cart");
  };

  return (
    <>
      <BlurFade delay={delay} inView>
        <Card className="group overflow-hidden rounded-xl border bg-card/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
          <div className="relative">
            <Link href={`/products/${product.slug}`} aria-label={product.title}>
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </Link>

            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              {product.badge && (
                <span className="rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
                  {product.badge}
                </span>
              )}
              {salePercentage && (
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm">
                  -{salePercentage}%
                </span>
              )}
            </div>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="absolute right-3 top-3 bg-background/90 shadow-sm backdrop-blur"
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => setWishlisted((value) => !value)}
            >
              <Heart
                className={
                  wishlisted ? "h-4 w-4 fill-current text-primary" : "h-4 w-4"
                }
              />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="absolute bottom-3 right-3 bg-background/90 opacity-100 shadow-sm backdrop-blur transition sm:opacity-0 sm:group-hover:opacity-100"
              aria-label={`Quick view ${product.title}`}
              onClick={() => setQuickViewOpen(true)}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {product.category}
              </p>

              {product.rating && (
                <p className="flex items-center gap-1 text-xs">
                  <Star className="h-3 w-3 fill-current text-yellow-500" />
                  {product.rating}
                </p>
              )}
            </div>

            <Link href={`/products/${product.slug}`}>
              <h3 className="mt-2 line-clamp-1 font-semibold transition hover:text-primary">
                {product.title}
              </h3>
            </Link>

            <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{formatPrice(product.price)}</p>
                  {product.originalPrice && (
                    <p className="text-xs text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </p>
                  )}
                </div>
                {product.stockStatus && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {product.stockStatus}
                  </p>
                )}
              </div>

              <Button type="button" onClick={handleAdd}>
                <ShoppingBag className="h-4 w-4" />
                {needsSelection ? "Choose" : "Add"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </BlurFade>

      <ProductQuickView
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}
