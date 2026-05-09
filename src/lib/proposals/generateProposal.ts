import type { GeneratedProposal, ProposalFormData, ProposalSection } from "./types";
import { templateDefinitions } from "./templates";

function splitLines(value: string) {
  return value
    .split(/\n|,|;/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildCommercialNotes(notes: string[]): ProposalSection {
  return {
    title: "Observações comerciais importantes",
    body: "Para manter a contratação transparente, estes pontos fazem parte das condições desta proposta.",
    items: notes,
  };
}

function buildWhatsAppMessage(data: ProposalFormData) {
  const template = templateDefinitions[data.templateId];

  return `Olá, ${data.clientName}. ${template.whatsappPrefix} Nela organizei objetivo, escopo, investimento, prazos e condições para facilitar sua análise. Se fizer sentido, posso te enviar agora para validarmos os próximos passos.`;
}

export function generateProposal(data: ProposalFormData): GeneratedProposal {
  const template = templateDefinitions[data.templateId];
  const deliverables = splitLines(data.deliverables);
  const notes = data.additionalNotes?.trim();
  const finalDeliverables = deliverables.length > 0 ? deliverables : template.defaultDeliverables;

  const sections: ProposalSection[] = [
    {
      title: "Apresentação",
      body: `Olá, ${data.clientName}. Sou ${data.professionalName} e preparei esta proposta para ${data.serviceType}. ${template.intro}`,
    },
    {
      title: "Posicionamento da proposta",
      body: template.positioning,
    },
    {
      title: "Objetivo do projeto",
      body: data.projectGoal,
    },
    {
      title: "Escopo e entregáveis",
      body: "O trabalho será conduzido com foco nos entregáveis abaixo, mantendo o escopo claro desde o início.",
      items: finalDeliverables,
    },
    ...template.specificSections.map((section) => ({
      title: section.title,
      body: section.body(data),
      items: section.items?.(data),
    })),
    {
      title: "Prazo e ritmo de execução",
      body: data.timeline,
    },
    {
      title: "Investimento",
      body: data.investment,
    },
    {
      title: "Condições de pagamento",
      body: data.paymentTerms,
    },
    {
      title: "Revisões e ajustes",
      body: `Esta proposta considera ${data.revisions}. Ajustes fora do escopo combinado podem ser orçados separadamente antes da execução.`,
    },
    buildCommercialNotes(template.riskNotes),
    {
      title: "Próximos passos",
      body: "Após a aprovação, alinhamos os materiais necessários, confirmamos o início do projeto e seguimos com as etapas combinadas nesta proposta.",
    },
    {
      title: "Termo simples de aceite",
      body: `Ao aprovar esta proposta, ${data.clientName} confirma ciência sobre escopo, prazos, investimento e condições descritas acima.`,
    },
  ];

  if (notes) {
    sections.splice(sections.length - 3, 0, {
      title: "Observações adicionais",
      body: notes,
    });
  }

  return {
    title: `Proposta comercial para ${data.clientName}`,
    subtitle: data.serviceType,
    clientName: data.clientName,
    professionalName: data.professionalName,
    templateLabel: template.label,
    sections,
    whatsappMessage: buildWhatsAppMessage(data),
    generatedAt: new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date()),
    brand: {
      brandName: data.professionalName,
      accentColor: template.brandColors.accentColor,
      secondaryColor: template.brandColors.secondaryColor,
    },
  };
}
