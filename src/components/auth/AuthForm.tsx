"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { createClient } from "@/lib/supabase/browser";

export function AuthForm() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "/dashboard";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  async function handleAuth(event: FormEvent<HTMLFormElement>, mode: "login" | "signup") {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setMessage("");

    const supabase = createClient();

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
            },
          });

    if (result.error) {
      setError(result.error.message);
      setIsSubmitting(false);
      return;
    }

    if (mode === "signup" && !result.data.session) {
      setMessage("Conta criada. Verifique seu e-mail se o Supabase pedir confirmação.");
      setIsSubmitting(false);
      return;
    }

    setIsLoggedIn(true);
    setMessage("Login realizado. Escolha para onde quer ir agora.");
    setIsSubmitting(false);
  }

  return (
    <Card className="mx-auto max-w-md animate-reveal">
      <form className="grid gap-5" onSubmit={(event) => handleAuth(event, "login")}>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">Entrar no Briefa</h1>
          <p className="mt-3 leading-7 text-zinc-600">Acesse sua conta para salvar propostas e ver seu histórico.</p>
        </div>

        <label className="grid gap-2 text-sm font-medium text-zinc-800">
          E-mail
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" required />
        </label>

        <label className="grid gap-2 text-sm font-medium text-zinc-800">
          Senha
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="mínimo 6 caracteres"
              minLength={6}
              className="pr-24"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-xs font-semibold text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              {showPassword ? "Ocultar" : "Ver senha"}
            </button>
          </div>
        </label>

        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : null}
        {message ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">{message}</p> : null}

        {isLoggedIn ? (
          <div className="grid gap-3 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-4">
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800">
              Ir para o dashboard
            </Link>
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full border border-white/80 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-50">
              Ver histórico de propostas
            </Link>
            <Link href="/criar" className="text-center text-sm font-semibold text-emerald-800 hover:text-emerald-950">
              Criar nova proposta
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Entrando..." : "Entrar"}
            </Button>
            <Button type="button" variant="secondary" disabled={isSubmitting} onClick={(event) => handleAuth(event as unknown as FormEvent<HTMLFormElement>, "signup")}>
              Criar conta
            </Button>
          </div>
        )}
      </form>
    </Card>
  );
}
