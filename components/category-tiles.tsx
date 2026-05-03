import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { categories, products } from "@/lib/mock-data";

export function CategoryTiles() {
  const visibleCategories = categories.filter((category) => category !== "All");

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
            Shop by mood
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Refined essentials, sorted.
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden text-sm font-medium text-muted-foreground transition hover:text-foreground md:inline"
        >
          View all
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visibleCategories.map((category, index) => {
          const product = products.find((item) => item.category === category);

          if (!product) return null;

          return (
            <BlurFade key={category} delay={index * 0.05} inView>
              <Link
                href="/products"
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-muted shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-hover active:scale-[0.98]"
              >
                <Image
                  src={product.image}
                  alt={category}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                  <div>
                    <p className="text-lg font-semibold">{category}</p>
                    <p className="mt-1 text-sm text-white/75">
                      {products.filter((item) => item.category === category).length} pieces
                    </p>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur transition-all duration-300 group-hover:scale-[1.03] group-hover:bg-white group-hover:text-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </BlurFade>
          );
        })}
      </div>
    </section>
  );
}
