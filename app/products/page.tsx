import { ProductGrid } from "@/components/product-grid";
import { products } from "@/lib/mock-data";

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
          The edit
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
          Premium essentials for everyday routines.
        </h1>
        <p className="mt-3 text-text-secondary">
          Search, filter, and sort a concise selection of footwear, carry,
          watches, and accessories.
        </p>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
