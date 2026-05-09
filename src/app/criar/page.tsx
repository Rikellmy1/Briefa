import { Suspense } from "react";
import Link from "next/link";
import { ProposalForm } from "@/components/proposal/ProposalForm";

export default function CreateProposalPage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-8">
      <div className="animate-reveal mx-auto mb-10 max-w-4xl">
        <Link href="/" className="rounded-full bg-white/60 px-4 py-2 text-sm font-semibold text-zinc-600 shadow-sm backdrop-blur transition hover:text-zinc-950">
          Briefa
        </Link>
        <h1 className="mt-8 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
          Conte o básico. O Briefa organiza a proposta.
        </h1>
        <p className="mt-4 max-w-2xl leading-8 text-zinc-600">
          Preencha os campos abaixo com linguagem simples. A proposta será gerada com estrutura profissional e pronta para revisar.
        </p>
      </div>
      <Suspense fallback={null}>
        <ProposalForm />
      </Suspense>
    </main>
  );
}
