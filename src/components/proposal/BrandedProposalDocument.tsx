import type { GeneratedProposal } from "@/lib/proposals/types";
import { ProposalSection } from "./ProposalSection";

export function BrandedProposalDocument({
  proposal,
  footer = "Proposta gerada com Briefa. Revise as informações antes de enviar ao cliente.",
}: {
  proposal: GeneratedProposal;
  footer?: string;
}) {
  const accentColor = proposal.brand?.accentColor || "#10b981";
  const secondaryColor = proposal.brand?.secondaryColor || "#0891b2";
  const brandName = proposal.brand?.brandName || "Briefa";
  const logoUrl = proposal.brand?.brandLogoUrl?.trim();

  return (
    <article
      className="proposal-document animate-reveal rounded-[2rem] border border-white/70 p-8 shadow-2xl shadow-zinc-900/10 sm:p-12"
      style={{
        "--proposal-accent": accentColor,
        "--proposal-secondary": secondaryColor,
      } as React.CSSProperties}
    >
      <div className="flex flex-col gap-8 border-b border-zinc-200 pb-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={logoUrl} alt={`Logo ${brandName}`} className="h-12 w-12 rounded-2xl border border-zinc-200 object-cover" />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-bold text-white" style={{ background: accentColor }}>
                {brandName.slice(0, 1).toUpperCase()}
              </div>
            )}
            <p className="text-sm font-semibold uppercase tracking-[0.25em]" style={{ color: accentColor }}>
              {brandName}
            </p>
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">{proposal.title}</h1>
          <p className="mt-4 text-lg text-zinc-600">{proposal.subtitle}</p>
        </div>
        <div className="rounded-2xl bg-zinc-50 p-5 text-sm text-zinc-600 sm:min-w-56">
          <p>
            <strong className="text-zinc-950">Modelo:</strong> {proposal.templateLabel}
          </p>
          <p className="mt-2">
            <strong className="text-zinc-950">Data:</strong> {proposal.generatedAt}
          </p>
          <p className="mt-2">
            <strong className="text-zinc-950">Profissional:</strong> {proposal.professionalName}
          </p>
        </div>
      </div>

      <div className="py-8">
        {proposal.sections.map((section) => (
          <ProposalSection key={section.title} section={section} />
        ))}
      </div>

      <footer className="border-t border-zinc-200 pt-6 text-sm text-zinc-500">{footer}</footer>
    </article>
  );
}
