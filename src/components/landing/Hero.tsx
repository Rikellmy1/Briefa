import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-shell mx-auto flex min-h-[760px] w-full max-w-7xl flex-col items-center justify-center px-6 py-20 text-center sm:px-8">
      <div data-parallax="0.08" className="animate-reveal mb-6 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-emerald-800 shadow-sm backdrop-blur-xl">
        Briefa para freelancers e MEIs
      </div>
      <h1 data-parallax="0.05" className="hero-title-gradient animate-reveal max-w-5xl text-5xl font-semibold tracking-tight sm:text-7xl">
        Do briefing à proposta profissional em minutos.
      </h1>
      <p data-parallax="0.025" className="animate-reveal-delayed mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
        Pare de mandar orçamento solto no WhatsApp. O Briefa transforma suas informações em uma proposta clara, bonita e pronta para enviar ao cliente.
      </p>
      <div className="animate-reveal-delayed mt-10 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/auth?redirectTo=/criar">Criar proposta grátis</ButtonLink>
        <ButtonLink href="#como-funciona" variant="secondary">
          Ver como funciona
        </ButtonLink>
      </div>
      <div className="animate-reveal-delayed mt-16 flex flex-col items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-zinc-500">
        Role para ver
        <div className="mouse-scroll" aria-hidden="true" />
      </div>
    </section>
  );
}
