import type { SavedProposal } from "@/lib/proposals/savedTypes";
import { EmptyDashboard } from "./EmptyDashboard";
import { ProposalHistoryCard } from "./ProposalHistoryCard";

export function ProposalHistoryList({ proposals }: { proposals: SavedProposal[] }) {
  if (proposals.length === 0) {
    return <EmptyDashboard />;
  }

  return (
    <section className="grid gap-4">
      {proposals.map((proposal) => (
        <ProposalHistoryCard key={proposal.id} proposal={proposal} />
      ))}
    </section>
  );
}
