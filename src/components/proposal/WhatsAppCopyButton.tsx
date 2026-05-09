"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function WhatsAppCopyButton({ message }: { message: string }) {
  const [copied, setCopied] = useState(false);

  async function copyMessage() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <Button type="button" variant="secondary" onClick={copyMessage}>
      {copied ? "Mensagem copiada" : "Copiar mensagem para WhatsApp"}
    </Button>
  );
}
