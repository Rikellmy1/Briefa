import { Card } from "@/components/ui/Card";

const niches = ["Social media", "Design", "Desenvolvimento", "Consultoria", "Serviços gerais"];

export function PricingPreview() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px] lg:items-center">
        <div className="animate-reveal">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">MVP gratuito</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Comece sem cadastro, sem cartão e sem complicação.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-600">
            A primeira versão foi pensada para validar rápido: você gera uma proposta profissional e já consegue enviar para um cliente real.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {niches.map((niche) => (
              <span key={niche} className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm text-zinc-700 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-emerald-200 hover:text-emerald-800">
                {niche}
              </span>
            ))}
          </div>
        </div>
        <Card className="animate-reveal-delayed relative overflow-hidden bg-emerald-50/80">
          <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-emerald-300/30 blur-2xl" />
          <p className="relative text-sm font-medium text-emerald-800">Depois da validação</p>
          <p className="relative mt-4 text-4xl font-semibold text-zinc-950">R$ 19 a R$ 49/mês</p>
          <p className="relative mt-4 leading-7 text-zinc-600">
            Futuramente, o plano Pro pode incluir histórico, marca própria, modelos premium, PDF avançado e assinatura/aceite digital.
          </p>
        </Card>
      </div>
    </section>
  );
}
