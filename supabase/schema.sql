-- Estado atual da tabela de inscrições.
-- O app não aplica este arquivo; ele só documenta o banco já existente.

create table public.inscricoes (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 8 and 30),
  email text not null check (char_length(email) > 0 and char_length(email) <= 200),
  nivel text not null check (nivel in ('iniciante', 'intermediario')),
  created_at timestamptz not null default now()
);

grant insert on public.inscricoes to anon, authenticated;
grant all on public.inscricoes to service_role;

alter table public.inscricoes enable row level security;

create policy "Qualquer visitante pode se inscrever"
  on public.inscricoes
  for insert
  to anon, authenticated
  with check (true);
