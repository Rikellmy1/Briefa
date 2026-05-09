import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { SavedProposalInsert } from "@/lib/proposals/savedTypes";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Faça login para acessar o histórico." }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("proposals")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ proposals: data });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Faça login para salvar propostas." }, { status: 401 });
  }

  const payload = (await request.json()) as SavedProposalInsert;
  const { formData, proposalData, status = "draft" } = payload;

  const { data, error } = await supabase
    .from("proposals")
    .insert({
      user_id: user.id,
      client_name: proposalData.clientName,
      service_type: proposalData.subtitle,
      template_label: proposalData.templateLabel,
      professional_name: proposalData.professionalName,
      form_data: formData,
      proposal_data: proposalData,
      status,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ proposalId: data.id });
}
