import { Card } from "@/components/ui/Card";
import type { SavedProposal } from "@/lib/proposals/savedTypes";

export function DashboardStats({ proposals }: { proposals: SavedProposal[] }) {
  const latest = proposals[0];
  const clients = new Set(proposals.map((proposal) => proposal.client_name)).size;

  const stats = [
    { label: "Propostas", value: proposals.length.toString() },
    { label: "Clientes", value: clients.toString() },
    { label: "Última proposta", value: latest ? new Date(latest.created_at).toLocaleDateString("pt-BR") : "—" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="animate-reveal">
          <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
          <p className="mt-3 text-3xl font-semibold text-zinc-950">{stat.value}</p>
        </Card>
      ))}
    </div>
  );
}
