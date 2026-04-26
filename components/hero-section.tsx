import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import { products } from "@/lib/mock-data";

export function HeroSection() {
  const heroProduct = products[0];
  const secondaryProduct = products[2];

  return (
    <section className="relative overflow-hidden border-b">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[0.85fr_1.15fr] md:items-center md:py-24">
        <BlurFade>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              New season edit
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight md:text-7xl">
              Essentials for modern everyday wear.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
              Refined pieces selected for clean lines, easy movement, and daily
              use. Built around the details you reach for again and again.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products">
                <Button size="lg" className="w-full sm:w-auto">
                  Shop New Arrivals
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Essentials
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t pt-6 text-sm">
              <div>
                <p className="font-semibold">8</p>
                <p className="mt-1 text-muted-foreground">Curated pieces</p>
              </div>
              <div>
                <p className="font-semibold">14 days</p>
                <p className="mt-1 text-muted-foreground">Easy returns</p>
              </div>
              <div>
                <p className="font-semibold">$150+</p>
                <p className="mt-1 text-muted-foreground">Free shipping</p>
              </div>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.15}>
          <div className="grid grid-cols-[1fr_0.7fr] gap-4">
            <Link
              href={`/products/${heroProduct.slug}`}
              className="group relative min-h-[28rem] overflow-hidden rounded-xl bg-muted"
            >
              <Image
                src={heroProduct.image}
                alt={heroProduct.title}
                fill
                priority
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 text-white">
                <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                  Featured
                </p>
                <p className="mt-2 text-xl font-semibold">
                  {heroProduct.title}
                </p>
              </div>
            </Link>

            <div className="grid gap-4">
              <Link
                href={`/products/${secondaryProduct.slug}`}
                className="group relative min-h-[16rem] overflow-hidden rounded-xl bg-muted"
              >
                <Image
                  src={secondaryProduct.image}
                  alt={secondaryProduct.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="rounded-xl border bg-card p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Curated
                </p>
                <p className="mt-3 text-2xl font-semibold leading-tight">
                  Clean silhouettes, quiet finishes, everyday function.
                </p>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
