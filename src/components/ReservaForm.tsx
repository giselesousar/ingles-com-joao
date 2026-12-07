import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function ReservaForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("sending");
    const { error } = await supabase.from("inscricoes").insert({
      nome: String(fd.get("nome") ?? "").trim(),
      whatsapp: String(fd.get("whatsapp") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      nivel: String(fd.get("nivel") ?? "iniciante"),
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
        E-mail
        <input name="email" type="email" required maxLength={200} className={input} />
      </label>
      <div className="grid gap-1.5">
        <div className="flex items-center gap-2">
          <label htmlFor="nivel" className="text-sm font-semibold">
            Turma de interesse
          </label>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label="Mais sobre o nível"
                  className="rounded-full text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Info className="h-4 w-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-72 text-center leading-relaxed">
                Escolha o nível que acredita ter. Não se preocupe com a precisão: o professor faz
                uma avaliação antes do início para confirmar a turma ideal para você.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <select id="nivel" name="nivel" className={input} defaultValue="iniciante">
          <option value="iniciante">Iniciante (terça e quinta)</option>
          <option value="intermediario">Intermediário (quarta, 2 aulas seguidas)</option>
        </select>
      </div>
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
