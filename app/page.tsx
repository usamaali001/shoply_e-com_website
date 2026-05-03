import { HeroSection } from "@/components/hero-section";
import { CategoryTiles } from "@/components/category-tiles";
import { ProductCard } from "@/components/product-card";
import { TrustStrip } from "@/components/trust-strip";
import { products } from "@/lib/mock-data";

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <>
      <HeroSection />
      <CategoryTiles />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
            Curated essentials
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Quiet pieces with daily purpose.
          </h2>
          <p className="mt-3 text-text-secondary">
            Selected footwear, carry, watches, and accessories that work across
            weekday routines and weekend plans.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              delay={index * 0.08}
              priority={index === 0}
            />
          ))}
        </div>
      </section>

      <TrustStrip />
    </>
  );
}
