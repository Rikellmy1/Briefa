import { notFound, redirect } from "next/navigation";
import { AppHeader } from "@/components/layout/AppHeader";
import { ProposalEditor } from "@/components/proposal/ProposalEditor";
import type { SavedProposal } from "@/lib/proposals/savedTypes";
import { createClient } from "@/lib/supabase/server";

export default async function EditProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/auth?redirectTo=/propostas/${id}/editar`);
  }

  const { data, error } = await supabase.from("proposals").select("*").eq("id", id).single();

  if (error || !data) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 py-8 sm:px-8">
      <AppHeader email={user.email} />
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Editor visual</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Personalize sua proposta</h1>
          <p className="mt-4 max-w-2xl leading-8 text-zinc-600">
            Ajuste textos, marca, cores e seções antes de enviar ao cliente ou salvar como PDF.
          </p>
        </div>
        <ProposalEditor savedProposal={data as SavedProposal} />
      </div>
    </main>
  );
}
