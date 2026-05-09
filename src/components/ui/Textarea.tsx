import type { TextareaHTMLAttributes } from "react";

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`min-h-28 w-full rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none backdrop-blur transition placeholder:text-zinc-400 hover:border-emerald-200 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100 ${className}`}
      {...props}
    />
  );
}
