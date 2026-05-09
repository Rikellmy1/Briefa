import type { HTMLAttributes, ReactNode } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`glass-card lift-card rounded-3xl p-6 ${className}`} {...props} />;
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="relative z-10 text-lg font-semibold tracking-tight text-zinc-950">{children}</h3>;
}
