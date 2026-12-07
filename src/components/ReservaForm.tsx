import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";

export function ReservaForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    const email = String(fd.get("email") ?? "").trim();
    const { error } = await supabase.from("inscricoes").insert({
      nome: String(fd.get("nome") ?? "").trim(),
      whatsapp: String(fd.get("whatsapp") ?? "").trim(),
      nivel: String(fd.get("nivel") ?? "iniciante"),
      ...(email ? { email } : {}),
    });
    setStatus(error ? "error" : "ok");
  }

  if (status === "ok") {
    return (
      <p className="rounded-lg border bg-secondary/50 p-8 text-lg font-semibold">
        Vaga reservada! O João vai entrar em contato pelo WhatsApp. 🎉
      </p>
    );
  }

  const input =
    "w-full rounded-md border border-input bg-background px-4 py-3 text-base outline-hidden focus:ring-2 focus:ring-ring";

  return (
    <form onSubmit={onSubmit} className="mx-auto grid max-w-md gap-4 text-left">
      <label className="grid gap-1.5 text-sm font-semibold">
        Nome
        <input name="nome" required minLength={2} maxLength={120} className={input} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        WhatsApp
        <input name="whatsapp" type="tel" required minLength={8} maxLength={30} placeholder="(11) 99999-9999" className={input} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        E-mail <span className="font-normal text-muted-foreground">(opcional)</span>
        <input name="email" type="email" maxLength={200} className={input} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Nível
        <select name="nivel" className={input} defaultValue="iniciante">
          <option value="iniciante">Iniciante (terça e quinta)</option>
          <option value="intermediario">Intermediário (quarta, 2 aulas seguidas)</option>
        </select>
      </label>
      {status === "error" && (
        <p className="text-sm text-destructive">Não foi possível enviar. Tente novamente.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 rounded-md bg-primary px-8 py-4 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "sending" ? "Enviando..." : "Reservar minha vaga"}
      </button>
    </form>
  );
}
