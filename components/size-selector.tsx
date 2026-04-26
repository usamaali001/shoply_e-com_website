"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SizeSelector({
  sizes,
  value,
  onChange,
  className,
}: {
  sizes: string[];
  value: string;
  onChange: (size: string) => void;
  className?: string;
}) {
  if (sizes.length === 0) return null;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Size</p>
        <p className="text-xs text-muted-foreground">Select one</p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {sizes.map((size) => (
          <Button
            key={size}
            type="button"
            variant={value === size ? "default" : "outline"}
            className="h-10"
            aria-pressed={value === size}
            onClick={() => onChange(size)}
          >
            {size}
          </Button>
        ))}
      </div>
    </div>
  );
}
