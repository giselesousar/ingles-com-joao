"use server";

import { getSupabase } from "@/lib/supabase";

const niveis = ["iniciante", "intermediario"] as const;

type Nivel = (typeof niveis)[number];

function isNivel(value: string): value is Nivel {
  return niveis.some((nivel) => nivel === value);
}

function campo(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

export async function reservarVaga(formData: FormData): Promise<{ ok: boolean }> {
  const nome = campo(formData, "nome");
  const whatsapp = campo(formData, "whatsapp");
  const email = campo(formData, "email");
  const nivel = campo(formData, "nivel");
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    nome.length < 2 ||
    nome.length > 120 ||
    whatsapp.length < 8 ||
    whatsapp.length > 30 ||
    email.length === 0 ||
    email.length > 200 ||
    !emailValido ||
    !isNivel(nivel)
  ) {
    return { ok: false };
  }

  try {
    const { error } = await getSupabase().from("inscricoes").insert({
      nome,
      whatsapp,
      email,
      nivel,
    });

    if (error) {
      console.error("Falha ao gravar inscrição:", error.message);
      return { ok: false };
    }

    return { ok: true };
  } catch (error) {
    console.error("Falha ao gravar inscrição:", error);
    return { ok: false };
  }
}
