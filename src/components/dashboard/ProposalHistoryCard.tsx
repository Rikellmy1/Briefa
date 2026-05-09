"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { SavedProposal } from "@/lib/proposals/savedTypes";

export function ProposalHistoryCard({ proposal }: { proposal: SavedProposal }) {
  const router = useRouter();

  async function deleteProposal() {
    const confirmed = window.confirm(`Excluir a proposta de ${proposal.client_name}?`);
    if (!confirmed) {
      return;
    }

    const response = await fetch(`/api/saved-proposals/${proposal.id}`, { method: "DELETE" });
    if (response.ok) {
      router.refresh();
    }
  }

  function duplicateProposal() {
    localStorage.setItem("briefa:lastForm", JSON.stringify(proposal.form_data));
    router.push("/criar?from=history");
  }

  return (
    <div className="lift-card rounded-3xl border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur transition">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">{proposal.template_label}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-950">{proposal.client_name}</h3>
          <p className="mt-1 text-zinc-600">{proposal.service_type}</p>
          <p className="mt-3 text-sm text-zinc-500">
            Criada em {new Date(proposal.created_at).toLocaleDateString("pt-BR")}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link href={`/propostas/${proposal.id}`} className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800">
            Abrir
          </Link>
          <Link href={`/propostas/${proposal.id}/editar`} className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/80 px-4 py-2 text-sm font-semibold text-zinc-950 shadow-sm backdrop-blur transition hover:bg-white">
            Editar
          </Link>
          <Button type="button" variant="secondary" onClick={duplicateProposal}>
            Duplicar
          </Button>
          <Button type="button" variant="ghost" onClick={deleteProposal}>
            Excluir
          </Button>
        </div>
      </div>
    </div>
  );
}
