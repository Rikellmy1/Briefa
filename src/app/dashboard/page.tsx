import { redirect } from "next/navigation";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { ProposalHistoryList } from "@/components/dashboard/ProposalHistoryList";
import { AppHeader } from "@/components/layout/AppHeader";
import { ButtonLink } from "@/components/ui/Button";
import type { SavedProposal } from "@/lib/proposals/savedTypes";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth?redirectTo=/dashboard");
  }

  const { data, error } = await supabase
    .from("proposals")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const proposals = (data ?? []) as SavedProposal[];

  return (
    <main className="min-h-screen px-6 py-8 sm:px-8">
      <AppHeader email={user.email} />
      <div className="mx-auto grid max-w-7xl gap-8">
        <section className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Histórico de propostas</h1>
            <p className="mt-4 max-w-2xl leading-8 text-zinc-600">
              Acompanhe propostas salvas, reabra versões anteriores e duplique briefings para novos clientes.
            </p>
          </div>
          <ButtonLink href="/criar">Nova proposta</ButtonLink>
        </section>

        <DashboardStats proposals={proposals} />
        <ProposalHistoryList proposals={proposals} />
      </div>
    </main>
  );
}
