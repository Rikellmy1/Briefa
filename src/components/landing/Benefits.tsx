import { Card, CardTitle } from "@/components/ui/Card";

const benefits = [
  {
    title: "Escopo sem confusão",
    text: "Organize objetivo, entregáveis, prazos e revisões para evitar pedidos fora do combinado.",
  },
  {
    title: "Mais profissionalismo",
    text: "Apresente preço e condições em uma proposta com cara de negócio sério, não de mensagem improvisada.",
  },
  {
    title: "Pronto para WhatsApp",
    text: "Copie uma mensagem curta para acompanhar a proposta e facilitar a conversa com o cliente.",
  },
];

export function Benefits() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        {benefits.map((benefit, index) => (
          <Card key={benefit.title} className="animate-reveal group min-h-56" style={{ animationDelay: `${index * 90}ms` }}>
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-lg font-bold text-white shadow-lg shadow-emerald-900/10 transition group-hover:rotate-6 group-hover:bg-emerald-600">
              {index + 1}
            </div>
            <CardTitle>{benefit.title}</CardTitle>
            <p className="mt-3 leading-7 text-zinc-600">{benefit.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
