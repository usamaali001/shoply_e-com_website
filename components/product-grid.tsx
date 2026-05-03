"use client";

import { useMemo, useState } from "react";
import { Product } from "@/types/product";
import { ProductCard } from "@/components/product-card";
import { ProductFilters } from "@/components/product-filters";

export function ProductGrid({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const hasActiveFilters =
    search.trim().length > 0 || category !== "All" || sort !== "default";

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
      result = [...result].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }

    return result;
  }, [products, search, category, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
  };

  return (
    <>
      <ProductFilters
        search={search}
        category={category}
        sort={sort}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onReset={resetFilters}
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"} found
        </p>

        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {search && (
              <span className="rounded-full border bg-surface px-3 py-1 shadow-sm">
                Search: {search}
              </span>
            )}
            {category !== "All" && (
              <span className="rounded-full border bg-surface px-3 py-1 shadow-sm">
                {category}
              </span>
            )}
          </div>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border bg-surface p-10 text-center shadow-soft">
          <h3 className="text-xl font-semibold">No pieces found</h3>
          <p className="mx-auto mt-2 max-w-sm text-muted-foreground">
            Try a broader search or reset the current filters to return to the
            full edit.
          </p>
          <button
            type="button"
            className="mt-5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            onClick={resetFilters}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              delay={index * 0.05}
            />
          ))}
        </div>
      )}
    </>
  );
}
