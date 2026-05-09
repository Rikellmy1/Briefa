import type { ProposalSection as ProposalSectionType } from "@/lib/proposals/types";

export function ProposalSection({ section }: { section: ProposalSectionType }) {
  return (
    <section className="break-inside-avoid border-t border-zinc-200 py-6 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold text-zinc-950">{section.title}</h2>
      <p className="mt-3 leading-7 text-zinc-700">{section.body}</p>
      {section.items?.length ? (
        <ul className="mt-4 grid gap-2 text-zinc-700">
          {section.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
