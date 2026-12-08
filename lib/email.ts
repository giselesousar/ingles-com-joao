import { createTransport } from "nodemailer";

const TURMAS = {
  iniciante: "Iniciante (terça e quinta)",
  intermediario: "Intermediário (quarta, 2 aulas seguidas)",
} as const;

const TIMEOUT_MS = 10_000;

export type Nivel = keyof typeof TURMAS;

type Reserva = {
  nome: string;
  whatsapp: string;
  email: string;
  nivel: Nivel;
};

const umaLinha = (valor: string): string => valor.replace(/[\r\n]+/g, " ").trim();

const textoDaReserva = (reserva: Reserva): string =>
  [
    "Nova reserva de vaga",
    "",
    `Nome: ${umaLinha(reserva.nome)}`,
    `WhatsApp: ${umaLinha(reserva.whatsapp)}`,
    `E-mail: ${umaLinha(reserva.email)}`,
    `Turma: ${TURMAS[reserva.nivel]}`,
  ].join("\n");

export const enviarReserva = async (reserva: Reserva): Promise<boolean> => {
  const destino = process.env.EMAIL_TO;
  const host = process.env.SMTP_HOST;
  const usuario = process.env.SMTP_USER;
  const senha = process.env.SMTP_PASS;
  const remetente = process.env.EMAIL_FROM || usuario;
  const porta = Number(process.env.SMTP_PORT ?? "587");

  if (!destino || !host || !usuario || !senha || !remetente || !Number.isFinite(porta)) {
    console.error("Correio não configurado.");
    return false;
  }

  const transporte = createTransport({
    host,
    port: porta,
    secure: porta === 465,
    auth: { user: usuario, pass: senha },
    connectionTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  });

  try {
    await transporte.sendMail({
      from: umaLinha(remetente),
      to: umaLinha(destino),
      replyTo: umaLinha(reserva.email),
      subject: "Nova reserva de vaga — Inglês com João",
      text: textoDaReserva(reserva),
    });

    return true;
  } catch (error) {
    const detalhe = error instanceof Error ? error.message : "erro desconhecido";
    console.error("Falha ao enviar reserva:", detalhe);
    return false;
  }
};
