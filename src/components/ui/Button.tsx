import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const baseClasses =
  "magnetic-button inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-zinc-950 text-white hover:bg-zinc-800 focus:ring-zinc-950",
  secondary: "border border-white/70 bg-white/80 text-zinc-950 shadow-sm backdrop-blur hover:bg-white focus:ring-zinc-300",
  ghost: "text-zinc-700 shadow-none hover:bg-white/70 focus:ring-zinc-300",
};

type Variant = keyof typeof variants;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: Variant;
};

export function Button({ className = "", variant = "primary", ...props }: ButtonProps) {
  return <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ className = "", variant = "primary", href, ...props }: ButtonLinkProps) {
  return <Link href={href} className={`${baseClasses} ${variants[variant]} ${className}`} {...props} />;
}
