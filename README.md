# Inglês com João

Landing page do curso de conversação. Uma página, FAQ e formulário de reserva de vaga.

A inscrição é gravada na tabela `inscricoes` do Supabase, pela server action em `lib/reservar.ts`.

## Desenvolvimento

```sh
npm install
npm run dev
```

Copie `.env.example` para `.env` e preencha `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY`. Essas variáveis ficam só no servidor.

## Scripts

- `npm run dev` — servidor local
- `npm run build` — build de produção
- `npm run start` — serve o build
