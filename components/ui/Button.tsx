import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "outline-dark" | "ghost";
  className?: string;
  external?: boolean;
};

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gold text-forest-deep hover:bg-gold-bright border border-gold",
  outline:
    "border border-ivory/40 text-ivory hover:border-gold hover:text-gold",
  "outline-dark":
    "border border-walnut/30 text-walnut hover:border-burgundy hover:text-burgundy",
  ghost: "text-gold hover:text-eth-yellow",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 text-sm tracking-[0.14em] uppercase font-semibold px-8 py-3.5 transition-colors";
  const classes = `${base} ${VARIANTS[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
