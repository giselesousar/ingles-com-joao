"use server";

import { headers } from "next/headers";
import { enviarReserva, type Nivel } from "@/lib/email";

const niveis = ["iniciante", "intermediario"] as const satisfies readonly Nivel[];
const JANELA_MS = 10 * 60 * 1000;
const LIMITE_DE_ENVIOS = 8;
const tentativas = new Map<string, readonly number[]>();

type Reserva = {
  nome: string;
  whatsapp: string;
  email: string;
  nivel: string;
};

const campo = (formData: FormData, name: string): string => String(formData.get(name) ?? "").trim();

const isNivel = (value: string): value is Nivel => niveis.some((nivel) => nivel === value);

const reservaValida = (reserva: Reserva): reserva is Reserva & { nivel: Nivel } => {
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reserva.email);

  return (
    reserva.nome.length >= 2 &&
    reserva.nome.length <= 120 &&
    reserva.whatsapp.length >= 8 &&
    reserva.whatsapp.length <= 30 &&
    reserva.email.length > 0 &&
    reserva.email.length <= 200 &&
    emailValido &&
    isNivel(reserva.nivel)
  );
};

const bloqueado = (origem: string): boolean => {
  const agora = Date.now();
  const recentes = (tentativas.get(origem) ?? []).filter((instante) => agora - instante < JANELA_MS);

  if (recentes.length >= LIMITE_DE_ENVIOS) {
    tentativas.set(origem, recentes);
    return true;
  }

  tentativas.set(origem, [...recentes, agora]);
  return false;
};

const origemDoPedido = async (): Promise<string> => {
  const cabecalhos = await headers();
  const encaminhado = cabecalhos.get("x-forwarded-for")?.split(",")[0]?.trim();

  return encaminhado || cabecalhos.get("x-real-ip") || "local";
};

export const reservarVaga = async (formData: FormData): Promise<{ ok: boolean }> => {
  const reserva = {
    nome: campo(formData, "nome"),
    whatsapp: campo(formData, "whatsapp"),
    email: campo(formData, "email"),
    nivel: campo(formData, "nivel"),
  };

  if (!reservaValida(reserva)) {
    return { ok: false };
  }

  if (bloqueado(await origemDoPedido())) {
    return { ok: false };
  }

  return { ok: await enviarReserva(reserva) };
};
