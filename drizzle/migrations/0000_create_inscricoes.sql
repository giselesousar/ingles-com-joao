CREATE TABLE public.inscricoes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL CHECK (char_length(nome) BETWEEN 2 AND 120),
  whatsapp text NOT NULL CHECK (char_length(whatsapp) BETWEEN 8 AND 30),
  email text CHECK (email IS NULL OR char_length(email) <= 200),
  nivel text NOT NULL CHECK (nivel IN ('iniciante','intermediario')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inscricoes TO anon, authenticated;
GRANT ALL ON public.inscricoes TO service_role;
ALTER TABLE public.inscricoes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Qualquer visitante pode se inscrever" ON public.inscricoes FOR INSERT TO anon, authenticated WITH CHECK (true);