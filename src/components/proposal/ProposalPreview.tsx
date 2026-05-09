"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ButtonLink } from "@/components/ui/Button";
import type { GeneratedProposal } from "@/lib/proposals/types";
import { BrandedProposalDocument } from "./BrandedProposalDocument";
import { PrintButton } from "./PrintButton";
import { WhatsAppCopyButton } from "./WhatsAppCopyButton";

function subscribeToProposalStore(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredProposalSnapshot() {
  const storedProposal = localStorage.getItem("briefa:lastProposal");
  return storedProposal;
}

function getServerProposalSnapshot() {
  return null;
}

export function ProposalPreview() {
  const storedProposal = useSyncExternalStore(
    subscribeToProposalStore,
    getStoredProposalSnapshot,
    getServerProposalSnapshot,
  );
  const proposal = storedProposal ? (JSON.parse(storedProposal) as GeneratedProposal) : null;

  if (!proposal) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-semibold text-zinc-950">Nenhuma proposta encontrada</h1>
        <p className="mt-4 leading-7 text-zinc-600">Crie uma proposta pelo formulário para visualizar o resultado aqui.</p>
        <div className="mt-6">
          <ButtonLink href="/criar">Criar proposta</ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="no-print glass-card mb-6 flex flex-col gap-3 rounded-3xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-sm font-semibold text-zinc-600 hover:text-zinc-950">
          Briefa
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/criar" variant="ghost">
            Editar briefing
          </ButtonLink>
          <WhatsAppCopyButton message={proposal.whatsappMessage} />
          <PrintButton />
        </div>
      </div>

      <BrandedProposalDocument proposal={proposal} />
    </div>
  );
}
