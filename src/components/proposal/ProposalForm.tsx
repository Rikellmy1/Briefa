"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { defaultProposalData } from "@/lib/proposals/defaults";
import { templateDefinitions } from "@/lib/proposals/templates";
import type { GeneratedProposal, ProposalFormData, ProposalTemplateId } from "@/lib/proposals/types";
import { createClient } from "@/lib/supabase/browser";

const templateOptions: Array<{ value: ProposalTemplateId; label: string; badge: string }> = [
  { value: "social-media", label: templateDefinitions["social-media"].label, badge: templateDefinitions["social-media"].badge },
  { value: "design", label: templateDefinitions.design.label, badge: templateDefinitions.design.badge },
  { value: "desenvolvimento", label: templateDefinitions.desenvolvimento.label, badge: templateDefinitions.desenvolvimento.badge },
  { value: "consultoria", label: templateDefinitions.consultoria.label, badge: templateDefinitions.consultoria.badge },
  { value: "trafego-pago", label: templateDefinitions["trafego-pago"].label, badge: templateDefinitions["trafego-pago"].badge },
  { value: "generico", label: templateDefinitions.generico.label, badge: templateDefinitions.generico.badge },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-zinc-800">
      {label}
      {children}
    </label>
  );
}

function getInitialFormData() {
  if (typeof window === "undefined") {
    return defaultProposalData;
  }

  const params = new URLSearchParams(window.location.search);
  const shouldLoadHistory = params.get("from") === "history";
  const storedForm = localStorage.getItem("briefa:lastForm");

  if (!shouldLoadHistory || !storedForm) {
    return defaultProposalData;
  }

  return JSON.parse(storedForm) as ProposalFormData;
}

export function ProposalForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ProposalFormData>(getInitialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const selectedTemplate = templateDefinitions[formData.templateId];

  function updateField(field: keyof ProposalFormData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        localStorage.setItem("briefa:lastForm", JSON.stringify(formData));
        router.push("/auth?redirectTo=/criar");
        return;
      }

      const response = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = (await response.json()) as { proposal?: GeneratedProposal; error?: string };

      if (!response.ok || !result.proposal) {
        setError(result.error ?? "Não foi possível gerar a proposta.");
        return;
      }

      const saveResponse = await fetch("/api/saved-proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formData, proposalData: result.proposal }),
      });
      const saveResult = (await saveResponse.json()) as { proposalId?: string; error?: string };

      if (!saveResponse.ok || !saveResult.proposalId) {
        setError(saveResult.error ?? "Proposta gerada, mas não foi possível salvar no histórico.");
        localStorage.setItem("briefa:lastProposal", JSON.stringify(result.proposal));
        return;
      }

      localStorage.setItem("briefa:lastForm", JSON.stringify(formData));
      localStorage.setItem("briefa:lastProposal", JSON.stringify(result.proposal));
      router.push(`/propostas/${saveResult.proposalId}`);
    } catch {
      setError("Não foi possível conectar com o gerador. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="form-shell mx-auto max-w-4xl animate-reveal-delayed">
      <form onSubmit={onSubmit} className="grid gap-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Seu nome ou empresa">
            <Input value={formData.professionalName} onChange={(event) => updateField("professionalName", event.target.value)} placeholder="Ex.: Ana Souza Studio" required />
          </Field>
          <Field label="Seu contato opcional">
            <Input value={formData.professionalContact} onChange={(event) => updateField("professionalContact", event.target.value)} placeholder="WhatsApp, e-mail ou Instagram" />
          </Field>
          <Field label="Nome do cliente">
            <Input value={formData.clientName} onChange={(event) => updateField("clientName", event.target.value)} placeholder="Ex.: Clínica Bem Viver" required />
          </Field>
          <Field label="Modelo da proposta">
            <Select value={formData.templateId} onChange={(event) => updateField("templateId", event.target.value)} required>
              {templateOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} — {option.badge}
                </option>
              ))}
            </Select>
            <div
              className="overflow-hidden rounded-3xl border border-white/70 p-4 text-sm shadow-lg shadow-zinc-900/5"
              style={{
                background: `linear-gradient(135deg, ${selectedTemplate.brandColors.accentColor}14, ${selectedTemplate.brandColors.secondaryColor}18)`,
              }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white"
                  style={{ background: selectedTemplate.brandColors.accentColor }}
                >
                  Template premium
                </span>
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-zinc-700">{selectedTemplate.badge}</span>
              </div>
              <p className="mt-3 font-semibold text-zinc-900">{selectedTemplate.label}</p>
              <p className="mt-1 leading-6 text-zinc-600">{selectedTemplate.intro}</p>
              <p className="mt-3 text-xs font-medium text-zinc-500">
                Inclui estrutura por nicho, observações comerciais, proteção de escopo e mensagem de WhatsApp contextual.
              </p>
            </div>
          </Field>
        </div>

        <Field label="Tipo de serviço">
          <Input value={formData.serviceType} onChange={(event) => updateField("serviceType", event.target.value)} placeholder="Ex.: Gestão mensal de Instagram" required />
        </Field>
        <Field label="Objetivo do projeto">
          <Textarea value={formData.projectGoal} onChange={(event) => updateField("projectGoal", event.target.value)} placeholder="Ex.: Melhorar a presença digital, gerar mais autoridade e organizar a comunicação da marca." required />
        </Field>
        <Field label="Escopo e entregáveis">
          <Textarea value={formData.deliverables} onChange={(event) => updateField("deliverables", event.target.value)} placeholder="Separe por linha ou vírgula. Ex.: 12 posts mensais, 4 reels, calendário editorial, reunião mensal" required />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Prazo ou duração">
            <Input value={formData.timeline} onChange={(event) => updateField("timeline", event.target.value)} placeholder="Ex.: Contrato mensal com início em 10 dias" required />
          </Field>
          <Field label="Investimento">
            <Input value={formData.investment} onChange={(event) => updateField("investment", event.target.value)} placeholder="Ex.: R$ 1.200/mês" required />
          </Field>
          <Field label="Condições de pagamento">
            <Input value={formData.paymentTerms} onChange={(event) => updateField("paymentTerms", event.target.value)} placeholder="Ex.: 50% na aprovação e 50% na entrega" required />
          </Field>
          <Field label="Revisões inclusas">
            <Input value={formData.revisions} onChange={(event) => updateField("revisions", event.target.value)} placeholder="Ex.: até 2 rodadas de ajustes por entrega" required />
          </Field>
        </div>
        <Field label="Observações adicionais">
          <Textarea value={formData.additionalNotes} onChange={(event) => updateField("additionalNotes", event.target.value)} placeholder="Ex.: Não inclui verba de anúncios, fotos profissionais ou ferramentas pagas." />
        </Field>

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-500">Faça login para salvar a proposta no seu histórico.</p>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Gerando e salvando..." : "Gerar e salvar proposta"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
