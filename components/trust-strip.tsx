import { RotateCcw, ShieldCheck, Sparkles, Truck } from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "Free shipping over $150",
    description: "Standard delivery on curated essentials.",
  },
  {
    icon: RotateCcw,
    title: "14-day returns",
    description: "Try pieces at home with easy returns.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    description: "Protected demo checkout experience.",
  },
  {
    icon: Sparkles,
    title: "Curated edits",
    description: "A tighter catalog with fewer compromises.",
  },
];

export function TrustStrip() {
  return (
    <section className="border-y bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex gap-3 rounded-lg p-2 transition-all duration-300 hover:bg-muted/60"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
