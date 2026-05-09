import type { ProposalFormData, ProposalTemplateId } from "./types";

export type TemplateSpecificSection = {
  title: string;
  body: (data: ProposalFormData) => string;
  items?: (data: ProposalFormData) => string[];
};

export type ProposalTemplateDefinition = {
  label: string;
  badge: string;
  intro: string;
  positioning: string;
  defaultDeliverables: string[];
  specificSections: TemplateSpecificSection[];
  riskNotes: string[];
  whatsappPrefix: string;
  brandColors: {
    accentColor: string;
    secondaryColor: string;
  };
};

export const templateDefinitions: Record<ProposalTemplateId, ProposalTemplateDefinition> = {
  "social-media": {
    label: "Social Media",
    badge: "Premium para recorrência",
    intro:
      "Esta proposta organiza estratégia, produção de conteúdo, rotina de aprovação e limites do escopo para uma gestão de redes sociais mais profissional.",
    positioning:
      "A proposta foi estruturada para deixar claro o valor estratégico do trabalho e evitar ruídos comuns em contratos mensais de conteúdo.",
    defaultDeliverables: ["Calendário editorial", "Produção de conteúdo", "Legendas", "Acompanhamento de desempenho"],
    specificSections: [
      {
        title: "Estratégia de conteúdo",
        body: () =>
          "O trabalho será guiado por pilares de conteúdo, consistência de publicação e comunicação alinhada ao posicionamento da marca.",
        items: () => ["Definição de temas prioritários", "Organização de calendário", "Ajustes conforme desempenho", "Comunicação com foco em autoridade e relacionamento"],
      },
      {
        title: "Rotina de aprovação",
        body: () =>
          "Para manter o calendário em dia, as aprovações devem acontecer dentro dos prazos combinados entre profissional e cliente.",
        items: () => ["Envio prévio para aprovação", "Rodadas de ajuste dentro do limite contratado", "Atrasos do cliente podem impactar a publicação"],
      },
      {
        title: "O que não está incluso",
        body: () =>
          "Esta proposta não inclui itens externos ao escopo de social media, salvo negociação específica.",
        items: () => ["Verba de anúncios", "Produção presencial de fotos/vídeos", "Ferramentas pagas", "Demandas urgentes fora do calendário"],
      },
    ],
    riskNotes: [
      "Crescimento orgânico depende de consistência, mercado, oferta e interação do público.",
      "Posts extras, urgências e mudanças fora do escopo podem ser orçados separadamente.",
      "Atrasos no envio de materiais podem alterar o calendário planejado.",
    ],
    whatsappPrefix: "Preparei uma proposta de social media com escopo, calendário, entregas e condições organizadas.",
    brandColors: { accentColor: "#10b981", secondaryColor: "#0891b2" },
  },
  design: {
    label: "Design",
    badge: "Premium criativo",
    intro:
      "Esta proposta estrutura direção criativa, entregáveis visuais, revisões e condições de uso para conduzir o projeto com clareza.",
    positioning:
      "A proposta foi pensada para proteger o processo criativo, reduzir retrabalho e alinhar expectativas antes da execução.",
    defaultDeliverables: ["Conceito visual", "Peças finais", "Arquivos de entrega", "Rodadas de revisão"],
    specificSections: [
      {
        title: "Direção criativa",
        body: () =>
          "A etapa criativa considera referências, objetivo do projeto e posicionamento da marca para chegar a uma solução visual coerente.",
        items: () => ["Alinhamento de referências", "Definição de linguagem visual", "Criação das peças combinadas", "Apresentação da solução"],
      },
      {
        title: "Revisões e aprovações",
        body: (data) =>
          `O projeto contempla ${data.revisions}. Revisões adicionais ou mudanças de direção após aprovação podem ser orçadas à parte.`,
      },
      {
        title: "Arquivos finais e direitos de uso",
        body: () =>
          "Os arquivos finais serão entregues nos formatos combinados. Arquivos editáveis, fontes, bancos de imagem e usos não previstos devem ser negociados previamente.",
      },
    ],
    riskNotes: [
      "Mudanças de briefing após aprovação podem alterar prazo e investimento.",
      "Arquivos editáveis só fazem parte da entrega se estiverem descritos no escopo.",
      "Revisões extras podem ser cobradas separadamente.",
    ],
    whatsappPrefix: "Preparei uma proposta de design com direção criativa, entregáveis, revisões e condições de uso bem definidos.",
    brandColors: { accentColor: "#8b5cf6", secondaryColor: "#ec4899" },
  },
  desenvolvimento: {
    label: "Desenvolvimento",
    badge: "Premium técnico",
    intro:
      "Esta proposta apresenta escopo técnico, etapas de desenvolvimento, critérios de validação e condições para entrega do projeto.",
    positioning:
      "A proposta foi estruturada para evitar escopo aberto e deixar claro o que será desenvolvido, validado e entregue.",
    defaultDeliverables: ["Implementação técnica", "Responsividade", "Validação", "Publicação ou orientação de entrega"],
    specificSections: [
      {
        title: "Escopo técnico",
        body: () =>
          "O desenvolvimento será conduzido com base nos requisitos descritos, priorizando clareza, usabilidade e estabilidade.",
        items: (data) => [data.serviceType, "Estruturação das telas/funcionalidades acordadas", "Ajustes de responsividade", "Validação antes da entrega"],
      },
      {
        title: "Etapas de desenvolvimento",
        body: () =>
          "O projeto será dividido em etapas para facilitar acompanhamento e aprovação progressiva.",
        items: () => ["Alinhamento técnico", "Desenvolvimento", "Revisão e ajustes", "Entrega/publicação"],
      },
      {
        title: "Manutenção e suporte",
        body: () =>
          "Suporte, manutenção recorrente, hospedagem, domínio e ferramentas pagas não estão inclusos, salvo se descritos no escopo.",
      },
    ],
    riskNotes: [
      "Mudanças funcionais após início podem exigir novo orçamento.",
      "Prazos dependem do envio de acessos, textos, imagens e aprovações.",
      "Custos de domínio, hospedagem, APIs e ferramentas de terceiros são de responsabilidade do cliente, salvo acordo diferente.",
    ],
    whatsappPrefix: "Preparei uma proposta técnica com escopo, etapas, critérios de entrega e condições do desenvolvimento.",
    brandColors: { accentColor: "#2563eb", secondaryColor: "#06b6d4" },
  },
  consultoria: {
    label: "Consultoria",
    badge: "Premium estratégico",
    intro:
      "Esta proposta descreve diagnóstico, metodologia, encontros e entregáveis para conduzir a consultoria com foco em decisão e plano de ação.",
    positioning:
      "A proposta foi estruturada para vender transformação e clareza, não apenas horas de reunião.",
    defaultDeliverables: ["Diagnóstico", "Plano de ação", "Encontros de acompanhamento", "Recomendações práticas"],
    specificSections: [
      {
        title: "Diagnóstico inicial",
        body: () =>
          "A consultoria começa com entendimento do cenário atual, principais desafios e prioridades para gerar recomendações aplicáveis.",
      },
      {
        title: "Metodologia de trabalho",
        body: () =>
          "O trabalho combina análise, encontros estratégicos e orientação prática para apoiar decisões e execução pelo cliente.",
        items: () => ["Levantamento de contexto", "Definição de prioridades", "Plano de ação", "Acompanhamento dos próximos passos"],
      },
      {
        title: "Responsabilidades do cliente",
        body: () =>
          "Para que a consultoria gere resultado, o cliente deve disponibilizar informações, participar dos encontros e executar ou delegar as ações combinadas.",
      },
    ],
    riskNotes: [
      "A consultoria orienta decisões, mas a execução e os resultados dependem da implementação pelo cliente.",
      "Reagendamentos devem ser solicitados com antecedência.",
      "Demandas fora do escopo podem ser tratadas em proposta complementar.",
    ],
    whatsappPrefix: "Preparei uma proposta de consultoria com diagnóstico, metodologia, encontros e plano de ação.",
    brandColors: { accentColor: "#f59e0b", secondaryColor: "#ef4444" },
  },
  "trafego-pago": {
    label: "Tráfego Pago",
    badge: "Premium performance",
    intro:
      "Esta proposta separa com clareza taxa de gestão, verba de mídia, rotina de otimização e expectativas para campanhas pagas.",
    positioning:
      "A proposta foi desenhada para evitar confusão entre investimento em mídia e pagamento do gestor, além de alinhar limites de resultado.",
    defaultDeliverables: ["Planejamento de campanhas", "Configuração inicial", "Acompanhamento e otimização", "Relatório de desempenho"],
    specificSections: [
      {
        title: "Objetivo das campanhas",
        body: (data) =>
          `As campanhas serão configuradas para apoiar o objetivo definido: ${data.projectGoal}. A estratégia pode ser ajustada conforme dados coletados durante a veiculação.`,
      },
      {
        title: "Verba de mídia x taxa de gestão",
        body: () =>
          "A verba de anúncios é o valor pago diretamente às plataformas, enquanto a taxa de gestão remunera planejamento, configuração, acompanhamento e otimizações.",
        items: () => ["Verba de mídia não está inclusa na taxa de gestão", "Investimento em anúncios deve ser aprovado pelo cliente", "Resultados variam conforme oferta, criativo, público e orçamento"],
      },
      {
        title: "Primeiros 30 dias",
        body: () =>
          "O início do trabalho envolve configuração, testes, leitura dos primeiros dados e ajustes. Esse período é essencial para aprendizado das campanhas.",
        items: () => ["Configuração e revisão de ativos", "Testes de público/criativos", "Acompanhamento de métricas", "Ajustes conforme desempenho"],
      },
    ],
    riskNotes: [
      "Não há garantia de faturamento, leads ou custo por resultado específico.",
      "Resultados dependem de oferta, página, atendimento, criativos, mercado e verba disponível.",
      "Bloqueios/reprovações de anúncios pelas plataformas podem afetar prazos.",
    ],
    whatsappPrefix: "Preparei uma proposta de tráfego pago separando taxa de gestão, verba de mídia, escopo e expectativas.",
    brandColors: { accentColor: "#ef4444", secondaryColor: "#f97316" },
  },
  generico: {
    label: "Serviços Profissionais",
    badge: "Premium essencial",
    intro:
      "Esta proposta reúne objetivo, escopo, entregáveis, investimento e próximos passos para uma contratação mais clara e profissional.",
    positioning:
      "A proposta foi organizada para reduzir dúvidas, formalizar expectativas e facilitar o aceite do cliente.",
    defaultDeliverables: ["Execução do serviço", "Alinhamentos necessários", "Entrega combinada", "Ajustes previstos"],
    specificSections: [
      {
        title: "Forma de trabalho",
        body: () =>
          "O serviço será conduzido com comunicação clara, checkpoints combinados e registro dos principais alinhamentos para manter o projeto organizado.",
      },
      {
        title: "Limites do escopo",
        body: () =>
          "Tudo que estiver fora dos entregáveis descritos deverá ser alinhado e aprovado antes de entrar na execução.",
      },
    ],
    riskNotes: [
      "Mudanças fora do escopo podem alterar prazo e investimento.",
      "Atrasos no envio de informações pelo cliente podem impactar a entrega.",
      "Condições não descritas nesta proposta devem ser combinadas por escrito.",
    ],
    whatsappPrefix: "Preparei uma proposta profissional com objetivo, escopo, investimento e próximos passos organizados.",
    brandColors: { accentColor: "#10b981", secondaryColor: "#0891b2" },
  },
};

export const templateLabels = Object.fromEntries(
  Object.entries(templateDefinitions).map(([key, template]) => [key, template.label]),
) as Record<ProposalTemplateId, string>;

export const templateIntros = Object.fromEntries(
  Object.entries(templateDefinitions).map(([key, template]) => [key, template.intro]),
) as Record<ProposalTemplateId, string>;

export const requiredFields: Array<keyof ProposalFormData> = [
  "professionalName",
  "clientName",
  "serviceType",
  "templateId",
  "projectGoal",
  "deliverables",
  "timeline",
  "investment",
  "paymentTerms",
  "revisions",
];
