import { Suspense } from "react";
import Link from "next/link";
import { AuthForm } from "@/components/auth/AuthForm";

export default function AuthPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-8">
      <div className="w-full">
        <div className="mx-auto mb-8 max-w-md text-center">
          <Link href="/" className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm backdrop-blur transition hover:text-zinc-950">
            Briefa
          </Link>
        </div>
        <Suspense fallback={null}>
          <AuthForm />
        </Suspense>
      </div>
    </main>
  );
}
