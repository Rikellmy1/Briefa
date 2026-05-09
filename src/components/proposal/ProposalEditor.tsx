"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { SavedProposal } from "@/lib/proposals/savedTypes";
import type { GeneratedProposal, ProposalBrand, ProposalSection } from "@/lib/proposals/types";
import { BrandedProposalDocument } from "./BrandedProposalDocument";
import { EditableSectionCard } from "./EditableSectionCard";

const defaultBrand: Required<ProposalBrand> = {
  brandName: "Briefa",
  brandLogoUrl: "",
  accentColor: "#10b981",
  secondaryColor: "#0891b2",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-zinc-800">
      {label}
      {children}
    </label>
  );
}

export function ProposalEditor({ savedProposal }: { savedProposal: SavedProposal }) {
  const router = useRouter();
  const [proposal, setProposal] = useState<GeneratedProposal>({
    ...savedProposal.proposal_data,
    brand: {
      ...defaultBrand,
      brandName: savedProposal.proposal_data.brand?.brandName || savedProposal.proposal_data.professionalName,
      ...savedProposal.proposal_data.brand,
    },
  });
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function updateProposal(update: Partial<GeneratedProposal>) {
    setProposal((current) => ({ ...current, ...update }));
  }

  function updateBrand(update: Partial<ProposalBrand>) {
    setProposal((current) => ({
      ...current,
      brand: {
        ...defaultBrand,
        ...current.brand,
        ...update,
      },
    }));
  }

  function updateSection(index: number, section: ProposalSection) {
    setProposal((current) => ({
      ...current,
      sections: current.sections.map((currentSection, currentIndex) =>
        currentIndex === index ? section : currentSection,
      ),
    }));
  }

  async function saveProposal() {
    setIsSaving(true);
    setError("");

    try {
      const response = await fetch(`/api/saved-proposals/${savedProposal.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ proposalData: proposal }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(result.error ?? "Não foi possível salvar as alterações.");
        return;
      }

      router.push(`/propostas/${savedProposal.id}`);
      router.refresh();
    } catch {
      setError("Não foi possível conectar ao servidor.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[480px_1fr] xl:items-start">
      <section className="grid gap-5">
        <div className="glass-card rounded-3xl p-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Marca da proposta</h2>
          <div className="mt-5 grid gap-4">
            <Field label="Nome da marca">
              <Input value={proposal.brand?.brandName ?? ""} onChange={(event) => updateBrand({ brandName: event.target.value })} />
            </Field>
            <Field label="URL do logo">
              <Input value={proposal.brand?.brandLogoUrl ?? ""} onChange={(event) => updateBrand({ brandLogoUrl: event.target.value })} placeholder="https://..." />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Cor principal">
                <Input type="color" value={proposal.brand?.accentColor ?? defaultBrand.accentColor} onChange={(event) => updateBrand({ accentColor: event.target.value })} className="h-12 p-2" />
              </Field>
              <Field label="Cor secundária">
                <Input type="color" value={proposal.brand?.secondaryColor ?? defaultBrand.secondaryColor} onChange={(event) => updateBrand({ secondaryColor: event.target.value })} className="h-12 p-2" />
              </Field>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Textos principais</h2>
          <div className="mt-5 grid gap-4">
            <Field label="Título">
              <Input value={proposal.title} onChange={(event) => updateProposal({ title: event.target.value })} />
            </Field>
            <Field label="Subtítulo/serviço">
              <Input value={proposal.subtitle} onChange={(event) => updateProposal({ subtitle: event.target.value })} />
            </Field>
            <Field label="Cliente">
              <Input value={proposal.clientName} onChange={(event) => updateProposal({ clientName: event.target.value })} />
            </Field>
            <Field label="Profissional">
              <Input value={proposal.professionalName} onChange={(event) => updateProposal({ professionalName: event.target.value })} />
            </Field>
            <Field label="Mensagem para WhatsApp">
              <Textarea value={proposal.whatsappMessage} onChange={(event) => updateProposal({ whatsappMessage: event.target.value })} />
            </Field>
          </div>
        </div>

        <div className="grid gap-4">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Seções</h2>
          {proposal.sections.map((section, index) => (
            <EditableSectionCard key={`${section.title}-${index}`} section={section} index={index} onChange={(updatedSection) => updateSection(index, updatedSection)} />
          ))}
        </div>

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : null}

        <div className="sticky bottom-4 z-20 flex flex-col gap-3 rounded-3xl border border-white/70 bg-white/80 p-4 shadow-2xl shadow-zinc-900/10 backdrop-blur sm:flex-row">
          <Button type="button" onClick={saveProposal} disabled={isSaving}>
            {isSaving ? "Salvando..." : "Salvar alterações"}
          </Button>
          <Button type="button" variant="secondary" onClick={() => router.push(`/propostas/${savedProposal.id}`)}>
            Cancelar
          </Button>
        </div>
      </section>

      <section className="xl:sticky xl:top-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Preview</p>
        <BrandedProposalDocument proposal={proposal} footer="Preview editável da proposta Briefa." />
      </section>
    </div>
  );
}
