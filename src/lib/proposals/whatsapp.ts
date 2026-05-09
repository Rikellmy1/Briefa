import type { ProposalFormData } from "./types";

export function generateWhatsAppMessage(data: ProposalFormData) {
  return `Olá, ${data.clientName}. Preparei uma proposta para ${data.serviceType}. Nela organizei objetivo, escopo, prazo, investimento e condições para facilitar sua análise. Se fizer sentido, posso te enviar agora para validarmos os próximos passos.`;
}
