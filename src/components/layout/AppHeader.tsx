import Link from "next/link";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { ButtonLink } from "@/components/ui/Button";

export function AppHeader({ email }: { email?: string }) {
  return (
    <header className="no-print mx-auto mb-8 flex w-full max-w-7xl flex-col gap-4 rounded-3xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
      <Link href="/dashboard" className="text-lg font-semibold tracking-tight text-zinc-950">
        Briefa
      </Link>
      <nav className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {email ? <span className="text-sm text-zinc-500">{email}</span> : null}
        <ButtonLink href="/dashboard" variant="ghost">
          Dashboard
        </ButtonLink>
        <ButtonLink href="/dashboard" variant="ghost">
          Histórico
        </ButtonLink>
        <ButtonLink href="/criar" variant="secondary">
          Nova proposta
        </ButtonLink>
        <LogoutButton />
      </nav>
    </header>
  );
}
