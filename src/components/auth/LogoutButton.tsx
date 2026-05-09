"use client";

import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/browser";

export function LogoutButton() {
  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <Button type="button" variant="ghost" onClick={logout}>
      Sair
    </Button>
  );
}
