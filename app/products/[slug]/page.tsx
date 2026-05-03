"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Heart,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { ProductCard } from "@/components/product-card";
import { QuantitySelector } from "@/components/quantity-selector";
import { SizeSelector } from "@/components/size-selector";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = products.find((item) => item.slug === params.slug);
  const addItem = useCart((state) => state.addItem);
  const [selectedImage, setSelectedImage] = useState(product?.image ?? "");
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  if (!product) return notFound();

  const productImages = product.images ?? [product.image];
  const isSoldOut = product.stockStatus === "Sold out";

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const addToCart = () => {
    addItem(product, {
      quantity,
      selectedSize: selectedSize || undefined,
    });
    toast.success("Added to cart");
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 pb-28 md:pb-16">
      <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-all duration-300 hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link href="/products" className="transition-all duration-300 hover:text-foreground">
          Products
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="line-clamp-1 text-foreground">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <BlurFade>
          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted shadow-soft md:aspect-square">
              <Image
                src={selectedImage}
                alt={product.title}
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover transition-transform duration-500"
              />
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
              {productImages.map((image) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  className={`relative aspect-square overflow-hidden rounded-lg border bg-muted transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] ${
                    selectedImage === image
                      ? "border-primary ring-2 ring-primary/20"
                      : "hover:border-foreground/30"
                  }`}
                >
                  <Image
                    src={image}
                    alt={product.title}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.1}>
          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {product.category}
              </span>

              {product.badge && (
                <span className="rounded-full bg-muted px-3 py-1 text-sm">
                  {product.badge}
                </span>
              )}

              {product.stockStatus && (
                <span className="rounded-full border bg-surface px-3 py-1 text-sm text-muted-foreground">
                  {product.stockStatus}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-start justify-between gap-4">
              <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                {product.title}
              </h1>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                onClick={() => setWishlisted((value) => !value)}
              >
                <Heart
                  className={
                    wishlisted
                      ? "h-4 w-4 fill-current text-primary"
                      : "h-4 w-4"
                  }
                />
              </Button>
            </div>

            {product.rating && (
              <div className="mt-4 flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 fill-current text-yellow-500" />
                <span>{product.rating}</span>
                {product.reviewCount && (
                  <span className="text-muted-foreground">
                    ({product.reviewCount} reviews)
                  </span>
                )}
              </div>
            )}

            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              {product.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <p className="text-3xl font-semibold">
                {formatPrice(product.price)}
              </p>
              {product.originalPrice && (
                <p className="text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
            </div>

            {product.colors && (
              <div className="mt-6">
                <p className="text-sm font-medium">Color</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      className="rounded-full border bg-surface px-3 py-1 text-sm text-muted-foreground"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <SizeSelector
                className="mt-6"
                sizes={product.sizes}
                value={selectedSize}
                onChange={setSelectedSize}
              />
            )}

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <Button
                className="h-10 flex-1 sm:flex-none"
                disabled={isSoldOut}
                onClick={addToCart}
              >
                {isSoldOut ? "Sold Out" : "Add to Cart"}
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1">
                <Truck className="mb-3 h-5 w-5 text-primary" />
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Complimentary over $150.
                </p>
              </div>

              <div className="rounded-xl border bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1">
                <RotateCcw className="mb-3 h-5 w-5 text-primary" />
                <h3 className="font-semibold">Easy Returns</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  14 days from delivery.
                </p>
              </div>

              <div className="rounded-xl border bg-surface p-4 shadow-soft transition-all duration-300 hover:-translate-y-1">
                <ShieldCheck className="mb-3 h-5 w-5 text-primary" />
                <h3 className="font-semibold">Secure Checkout</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Protected demo flow.
                </p>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-20">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
              Complete the edit
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              Related pieces
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {relatedProducts.map((item, index) => (
              <ProductCard key={item.id} product={item} delay={index * 0.05} />
            ))}
          </div>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 p-4 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-7xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{product.title}</p>
            <p className="text-sm text-muted-foreground">
              {formatPrice(product.price)}
            </p>
          </div>
          <Button disabled={isSoldOut} onClick={addToCart}>
            {isSoldOut ? "Sold Out" : "Add"}
          </Button>
        </div>
      </div>
    </section>
  );
}
