"use client";

import type { ProposalSection } from "@/lib/proposals/types";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export function EditableSectionCard({
  section,
  index,
  onChange,
}: {
  section: ProposalSection;
  index: number;
  onChange: (section: ProposalSection) => void;
}) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
      <p className="mb-4 text-sm font-semibold text-emerald-700">Seção {index + 1}</p>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-zinc-800">
          Título
          <Input value={section.title} onChange={(event) => onChange({ ...section, title: event.target.value })} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-zinc-800">
          Texto
          <Textarea value={section.body} onChange={(event) => onChange({ ...section, body: event.target.value })} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-zinc-800">
          Itens em lista, um por linha
          <Textarea
            value={(section.items ?? []).join("\n")}
            onChange={(event) =>
              onChange({
                ...section,
                items: event.target.value
                  .split("\n")
                  .map((item) => item.trim())
                  .filter(Boolean),
              })
            }
            placeholder="Opcional"
          />
        </label>
      </div>
    </div>
  );
}
