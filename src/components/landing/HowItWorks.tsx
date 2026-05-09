const steps = [
  "Responda um briefing guiado sobre cliente, serviço, escopo e preço.",
  "O Briefa monta uma proposta com apresentação, objetivo, entregáveis e condições.",
  "Revise, copie a mensagem para WhatsApp e salve como PDF pelo navegador.",
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-zinc-950 px-6 py-24 text-white sm:px-8">
      <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <p className="animate-reveal text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Como funciona</p>
        <h2 className="animate-reveal mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Uma proposta clara antes do cliente esquecer da conversa.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step} className="step-card animate-reveal rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/10 backdrop-blur transition hover:-translate-y-2 hover:border-emerald-300/30 hover:bg-white/10">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-300 font-bold text-zinc-950 shadow-lg shadow-emerald-900/20">
                {index + 1}
              </span>
              <p className="relative z-10 mt-5 leading-7 text-zinc-200">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
