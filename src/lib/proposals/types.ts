export type ProposalTemplateId =
  | "social-media"
  | "design"
  | "desenvolvimento"
  | "consultoria"
  | "trafego-pago"
  | "generico";

export type ProposalFormData = {
  professionalName: string;
  professionalContact?: string;
  clientName: string;
  serviceType: string;
  templateId: ProposalTemplateId;
  projectGoal: string;
  deliverables: string;
  timeline: string;
  investment: string;
  paymentTerms: string;
  revisions: string;
  additionalNotes?: string;
};

export type ProposalSection = {
  title: string;
  body: string;
  items?: string[];
};

export type ProposalBrand = {
  brandName?: string;
  brandLogoUrl?: string;
  accentColor?: string;
  secondaryColor?: string;
};

export type GeneratedProposal = {
  title: string;
  subtitle: string;
  clientName: string;
  professionalName: string;
  templateLabel: string;
  sections: ProposalSection[];
  whatsappMessage: string;
  generatedAt: string;
  brand?: ProposalBrand;
};
