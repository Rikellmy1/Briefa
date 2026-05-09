import { ButtonLink } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="px-6 py-24 sm:px-8">
      <div className="animated-cta animate-reveal mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] p-10 text-center text-zinc-950 shadow-2xl shadow-emerald-900/10 sm:p-16">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Transforme a próxima conversa em proposta.</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8">
          Teste o Briefa criando uma proposta de exemplo para um cliente real ou fictício.
        </p>
        <div className="mt-8">
          <ButtonLink href="/auth?redirectTo=/criar">Criar minha proposta</ButtonLink>
        </div>
      </div>
    </section>
  );
}
