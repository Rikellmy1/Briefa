import type { GeneratedProposal, ProposalFormData } from "./types";

export type SavedProposal = {
  id: string;
  user_id: string;
  client_name: string;
  service_type: string;
  template_label: string;
  professional_name: string;
  form_data: ProposalFormData;
  proposal_data: GeneratedProposal;
  status: "draft" | "sent" | "accepted" | "archived";
  created_at: string;
  updated_at: string;
};

export type SavedProposalInsert = {
  formData: ProposalFormData;
  proposalData: GeneratedProposal;
  status?: SavedProposal["status"];
};
