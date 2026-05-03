import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";
import MagneticButton from "@/components/magnetic-button";
import { products } from "@/lib/mock-data";

export function HeroSection() {
  const heroProduct = products[0];
  const secondaryProduct = products[2];

  return (
    <section className="relative overflow-hidden border-b bg-[linear-gradient(180deg,hsl(var(--background)),hsl(var(--muted)/0.45))]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-24">
        <BlurFade>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-text-muted">
              New collection
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[0.96] tracking-tight md:text-6xl lg:text-7xl">
              Move with style.
              <span className="block text-primary">Built for everyday.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-text-secondary">
              Discover performance, comfort, and modern silhouettes blended for
              fast routines and slow weekends.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <MagneticButton href="/products" className="w-full sm:w-auto">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </MagneticButton>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 w-full border-border bg-transparent px-6 hover:bg-muted-bg sm:w-auto"
              >
                <Link href="/products">
                  Explore
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t pt-6 text-sm">
              <div>
                <p className="font-semibold">8</p>
                <p className="mt-1 text-text-secondary">Curated pieces</p>
              </div>
              <div>
                <p className="font-semibold">14 days</p>
                <p className="mt-1 text-text-secondary">Easy returns</p>
              </div>
              <div>
                <p className="font-semibold">$150+</p>
                <p className="mt-1 text-text-secondary">Free shipping</p>
              </div>
            </div>
          </div>
        </BlurFade>

        <BlurFade delay={0.15}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_0.7fr]">
            <Link
              href={`/products/${heroProduct.slug}`}
              className="group relative min-h-[22rem] overflow-hidden rounded-xl bg-muted shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-hover active:scale-[0.98] sm:min-h-[30rem]"
            >
              <Image
                src={heroProduct.image}
                alt={heroProduct.title}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, (min-width: 640px) 58vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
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
                className="group relative min-h-[16rem] overflow-hidden rounded-xl bg-muted shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-hover active:scale-[0.98]"
              >
                <Image
                  src={secondaryProduct.image}
                  alt={secondaryProduct.title}
                  fill
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 38vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>

              <div className="rounded-xl border bg-surface p-5 shadow-soft">
                <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">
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
