ALTER TABLE public.inscricoes ALTER COLUMN email SET NOT NULL;
ALTER TABLE public.inscricoes ADD CONSTRAINT inscricoes_email_not_empty CHECK (char_length(email) > 0);