import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AppHeader } from "@/components/layout/AppHeader";
import { ButtonLink } from "@/components/ui/Button";
import { PrintButton } from "@/components/proposal/PrintButton";
import { WhatsAppCopyButton } from "@/components/proposal/WhatsAppCopyButton";
import { BrandedProposalDocument } from "@/components/proposal/BrandedProposalDocument";
import type { SavedProposal } from "@/lib/proposals/savedTypes";
import { createClient } from "@/lib/supabase/server";

export default async function SavedProposalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/auth?redirectTo=/propostas/${id}`);
  }

  const { data, error } = await supabase.from("proposals").select("*").eq("id", id).single();

  if (error || !data) {
    notFound();
  }

  const savedProposal = data as SavedProposal;
  const proposal = savedProposal.proposal_data;

  return (
    <main className="min-h-screen px-6 py-8 sm:px-8">
      <AppHeader email={user.email} />
      <div className="mx-auto max-w-5xl">
        <div className="no-print glass-card mb-6 flex flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/dashboard" className="text-sm font-semibold text-zinc-600 hover:text-zinc-950">
            Voltar ao dashboard
          </Link>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={`/propostas/${id}/editar`} variant="secondary">
              Editar proposta
            </ButtonLink>
            <ButtonLink href="/criar" variant="ghost">
              Nova proposta
            </ButtonLink>
            <WhatsAppCopyButton message={proposal.whatsappMessage} />
            <PrintButton />
          </div>
        </div>

        <BrandedProposalDocument proposal={proposal} footer="Proposta salva no histórico do Briefa." />
      </div>
    </main>
  );
}
