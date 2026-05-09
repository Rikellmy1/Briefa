import { generateProposal } from "@/lib/proposals/generateProposal";
import { requiredFields } from "@/lib/proposals/templates";
import type { ProposalFormData } from "@/lib/proposals/types";

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as ProposalFormData;
    const missingFields = requiredFields.filter((field) => !String(data[field] ?? "").trim());

    if (missingFields.length > 0) {
      return Response.json(
        { error: "Preencha todos os campos obrigatórios.", missingFields },
        { status: 400 },
      );
    }

    return Response.json({ proposal: generateProposal(data) });
  } catch {
    return Response.json(
      { error: "Não foi possível gerar a proposta. Revise os dados e tente novamente." },
      { status: 400 },
    );
  }
}
