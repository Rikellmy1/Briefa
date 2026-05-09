import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function EmptyDashboard() {
  return (
    <Card className="animate-reveal text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">Nenhuma proposta salva ainda</h2>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-zinc-600">
        Crie sua primeira proposta para começar a montar seu histórico no Briefa.
      </p>
      <div className="mt-6">
        <ButtonLink href="/criar">Criar primeira proposta</ButtonLink>
      </div>
    </Card>
  );
}
