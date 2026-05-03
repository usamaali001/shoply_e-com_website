"use client";

import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
  href?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export default function MagneticButton({
  children,
  className,
  href,
  onMouseLeave,
  onMouseMove,
  type = "button",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    onMouseMove?.(event as React.MouseEvent<HTMLButtonElement>);

    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    element.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px) scale(1.03)`;
  };

  const reset = (
    event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    onMouseLeave?.(event as React.MouseEvent<HTMLButtonElement>);

    if (ref.current) {
      ref.current.style.transform = "translate(0, 0) scale(1)";
    }
  };

  const classes = cn(
    "inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:shadow-hover active:scale-[0.98]",
    className,
  );

  if (href) {
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseMove={handleMouseMove}
        onMouseLeave={reset}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      {...props}
    >
      {children}
    </button>
  );
}
