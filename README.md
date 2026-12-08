# Inglês com João

Landing page do curso de conversação. Uma página, FAQ e formulário de reserva de vaga.

A inscrição é enviada por e-mail, pela server action em `lib/reservar.ts`.

## Desenvolvimento

```sh
npm install
npm run dev
```

Copie `.env.example` para `.env` e preencha o destinatário (`EMAIL_TO`) e o SMTP. Essas variáveis ficam só no servidor.

## Scripts

- `npm run dev` — servidor local
- `npm run build` — build de produção
- `npm run start` — serve o build
