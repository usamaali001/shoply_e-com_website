import Link from "next/link";
import { categories } from "@/lib/mock-data";

export function Footer() {
  return (
    <footer className="border-t bg-surface/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Auraluxe
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
            Premium everyday essentials selected for clean lines, considered
            materials, and easy movement.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Shop</h3>
          <div className="mt-3 grid gap-2">
            {categories
              .filter((category) => category !== "All")
              .map((category) => (
                <Link
                  key={category}
                  href="/products"
                  className="text-sm text-muted-foreground transition-all duration-300 hover:text-foreground"
                >
                  {category}
                </Link>
              ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Support</h3>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <span>Free shipping over $150</span>
            <span>Easy 14-day returns</span>
            <span>Secure demo checkout</span>
          </div>
        </div>
      </div>

      <div className="border-t py-5">
        <div className="mx-auto max-w-7xl px-6 text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Auraluxe. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
