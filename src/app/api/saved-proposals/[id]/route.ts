import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import type { GeneratedProposal } from "@/lib/proposals/types";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Faça login para acessar esta proposta." }, { status: 401 });
  }

  const { data, error } = await supabase.from("proposals").select("*").eq("id", id).single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json({ proposal: data });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Faça login para editar propostas." }, { status: 401 });
  }

  const payload = (await request.json()) as { proposalData?: GeneratedProposal };

  if (!payload.proposalData) {
    return NextResponse.json({ error: "Dados da proposta não enviados." }, { status: 400 });
  }

  const { error } = await supabase
    .from("proposals")
    .update({
      client_name: payload.proposalData.clientName,
      service_type: payload.proposalData.subtitle,
      template_label: payload.proposalData.templateLabel,
      professional_name: payload.proposalData.professionalName,
      proposal_data: payload.proposalData,
    })
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Faça login para excluir propostas." }, { status: 401 });
  }

  const { error } = await supabase.from("proposals").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
