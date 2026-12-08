"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent, type PointerEvent } from "react";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const TURMAS = {
  iniciante: "Iniciante (terça e quinta)",
  intermediario: "Intermediário (quarta, 2 aulas seguidas)",
} as const;

const ACCESS_KEY = "d2dec920-8593-4a45-a16e-a22dbe475467";
const ENDPOINT = "https://api.web3forms.com/submit";
const ASSUNTO = "Nova reserva de vaga — Inglês com João";

type Nivel = keyof typeof TURMAS;

type Reserva = {
  nome: string;
  nascimento: string;
  whatsapp: string;
  email: string;
  nivel: Nivel;
};

type Status = "idle" | "sending" | "ok" | "error";

const inputClassName =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-hidden placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

const umaLinha = (valor: string): string => valor.replace(/[\r\n]+/g, " ").trim();

const campo = (formData: FormData, name: string): string => umaLinha(String(formData.get(name) ?? ""));

const emailValido = (valor: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

const mascaraWhatsapp = (valor: string): string => {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);

  if (digitos.length === 0) return "";
  if (digitos.length < 3) return `(${digitos}`;

  const ddd = digitos.slice(0, 2);
  const numero = digitos.slice(2);

  if (numero.length <= 4) return `(${ddd}) ${numero}`;
  if (digitos.length <= 10) return `(${ddd}) ${numero.slice(0, 4)}-${numero.slice(4)}`;

  return `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`;
};

const whatsappValido = (valor: string): boolean => {
  const digitos = valor.replace(/\D/g, "");
  return digitos.length === 10 || digitos.length === 11;
};

const mascaraData = (valor: string): string => {
  const digitos = valor.replace(/\D/g, "").slice(0, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
};

const dataNascimentoValida = (valor: string): boolean => {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
  if (!match) return false;

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const ano = Number(match[3]);
  const data = new Date(ano, mes - 1, dia);
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return (
    ano >= 1900 &&
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia &&
    data <= hoje
  );
};

const isNivel = (valor: string): valor is Nivel => valor === "iniciante" || valor === "intermediario";

function AjudaTurma() {
  const [aberta, setAberta] = useState(false);
  const toque = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "touch") return;
    toque.current = true;
    event.preventDefault();
    event.stopPropagation();
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== "touch") return;
    setAberta((atual) => !atual);
  }

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    if (!toque.current) return;
    toque.current = false;
    event.preventDefault();
  }

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip open={aberta} onOpenChange={setAberta}>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label="Mais sobre o nível"
            className="inline-flex rounded-full p-1 text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onClick={onClick}
          >
            <Info className="h-4 w-4" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-72 text-center leading-relaxed">
          Escolha o nível que acredita ter. Não se preocupe com a precisão: o professor faz uma
          avaliação antes do início para confirmar a turma ideal para você.
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

const reservaValida = (reserva: {
  nome: string;
  nascimento: string;
  whatsapp: string;
  email: string;
  nivel: string;
}): reserva is Reserva =>
  reserva.nome.length >= 2 &&
  reserva.nome.length <= 120 &&
  dataNascimentoValida(reserva.nascimento) &&
  whatsappValido(reserva.whatsapp) &&
  reserva.email.length > 0 &&
  reserva.email.length <= 200 &&
  emailValido(reserva.email) &&
  isNivel(reserva.nivel);

const envioAceito = (valor: unknown): boolean =>
  typeof valor === "object" && valor !== null && "success" in valor && valor.success === true;

export function ReservaForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [nascimento, setNascimento] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  function onNascimentoChange(event: ChangeEvent<HTMLInputElement>) {
    setNascimento(mascaraData(event.target.value));
  }

  function onWhatsappChange(event: ChangeEvent<HTMLInputElement>) {
    setWhatsapp(mascaraWhatsapp(event.target.value));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const reserva = {
      nome: campo(formData, "name"),
      nascimento: campo(formData, "nascimento"),
      whatsapp: campo(formData, "whatsapp"),
      email: campo(formData, "email"),
      nivel: campo(formData, "nivel"),
    };

    if (!reservaValida(reserva)) {
      setStatus("error");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: ASSUNTO,
          name: reserva.nome,
          email: reserva.email,
          data_nascimento: reserva.nascimento,
          whatsapp: reserva.whatsapp,
          turma: TURMAS[reserva.nivel],
          ...(formData.get("botcheck") ? { botcheck: true } : {}),
        }),
      });
      const resultado: unknown = await response.json();
      setStatus(envioAceito(resultado) ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <p className="rounded-lg border bg-secondary/50 p-8 text-xs font-semibold">
        Vaga reservada! Entraremos em contato com você. 🎉
      </p>
    );
  }

  return (
    <form
      action={ENDPOINT}
      method="POST"
      onSubmit={onSubmit}
      className="mx-auto grid max-w-sm gap-4 text-left"
    >
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input type="hidden" name="subject" value={ASSUNTO} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="grid gap-1.5 text-xs font-semibold">
        Nome completo
        <input
          name="name"
          required
          minLength={2}
          maxLength={120}
          placeholder="Seu nome"
          className={inputClassName}
        />
      </label>
      <label className="grid gap-1.5 text-xs font-semibold">
        Data de nascimento
        <input
          name="nascimento"
          type="text"
          inputMode="numeric"
          autoComplete="bday"
          required
          minLength={10}
          maxLength={10}
          pattern="\d{2}/\d{2}/\d{4}"
          placeholder="dd/mm/aaaa"
          value={nascimento}
          onChange={onNascimentoChange}
          className={inputClassName}
        />
      </label>
      <label className="grid gap-1.5 text-xs font-semibold">
        WhatsApp
        <input
          name="whatsapp"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          required
          minLength={14}
          maxLength={16}
          pattern="\(\d{2}\) \d{4,5}-\d{4}"
          placeholder="(11) 99999-9999"
          value={whatsapp}
          onChange={onWhatsappChange}
          className={inputClassName}
        />
      </label>
      <label className="grid gap-1.5 text-xs font-semibold">
        E-mail
        <input
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder="exemplo@email.com"
          className={inputClassName}
        />
      </label>
      <div className="grid gap-1.5">
        <div className="flex items-center gap-2">
          <label htmlFor="nivel" className="text-xs font-semibold">
            Turma de interesse
          </label>
          <AjudaTurma />
        </div>
        <select id="nivel" name="nivel" className={inputClassName} defaultValue="iniciante">
          <option value="iniciante">Iniciante (terça e quinta)</option>
          <option value="intermediario">Intermediário (quarta, 2 aulas seguidas)</option>
        </select>
      </div>
      {status === "error" && (
        <p className="text-xs text-destructive">Não foi possível enviar. Tente novamente.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 rounded-md bg-primary px-6 py-3 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "sending" ? "Enviando..." : "Reservar minha vaga"}
      </button>
    </form>
  );
}
