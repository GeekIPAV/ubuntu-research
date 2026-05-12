
-- 1. Adicionar colunas em falta à tabela profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS primeiros_nomes TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS ultimos_nomes TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS genero TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS doc_id_numero TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS doc_id_tipo TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS doc_id_validade DATE,
  ADD COLUMN IF NOT EXISTS pais_nacionalidade TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS pais_origem TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS concelho_nascimento TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS profissao TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS instituicao_trabalho TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS consentimento_dados BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS concelho_residencia TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS codigo_postal_cp4 TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS codigo_postal_cp3 TEXT DEFAULT '',
  ADD COLUMN IF NOT EXISTS nivel_escolaridade TEXT DEFAULT '';

-- Garantir unicidade do NIF (apenas quando preenchido)
CREATE UNIQUE INDEX IF NOT EXISTS profiles_nif_unique_idx
  ON public.profiles (nif) WHERE nif <> '';

-- 2. Adicionar coluna estado à tabela notion_entities (mantendo as existentes)
ALTER TABLE public.notion_entities
  ADD COLUMN IF NOT EXISTS estado TEXT NOT NULL DEFAULT 'Ativo';

-- 3. Criar tabela acoes_formacao (sessões específicas)
CREATE TABLE IF NOT EXISTS public.acoes_formacao (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  notion_id TEXT UNIQUE,
  entidade_id TEXT REFERENCES public.notion_entities(id) ON DELETE SET NULL,
  titulo TEXT NOT NULL DEFAULT '',
  categoria TEXT NOT NULL DEFAULT 'FTC' CHECK (categoria IN ('FTC', 'FTP', 'SU', 'SF')),
  data_acao DATE,
  estado_inscricoes TEXT NOT NULL DEFAULT 'Fechado' CHECK (estado_inscricoes IN ('Inscrições Abertas', 'Fechado')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.acoes_formacao ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Ações de formação visíveis a autenticados"
  ON public.acoes_formacao FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins gerem ações de formação"
  ON public.acoes_formacao FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER trg_acoes_formacao_updated_at
  BEFORE UPDATE ON public.acoes_formacao
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 4. Criar tabela inscricoes_formacao (separada da enrollments existente)
CREATE TABLE IF NOT EXISTS public.inscricoes_formacao (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  acao_id UUID NOT NULL REFERENCES public.acoes_formacao(id) ON DELETE CASCADE,
  estado TEXT NOT NULL DEFAULT 'Inscrito' CHECK (estado IN ('Inscrito', 'Presente', 'Desistiu', 'Faltou')),
  inscrito_em TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, acao_id)
);

ALTER TABLE public.inscricoes_formacao ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Utilizadores veem as próprias inscrições"
  ON public.inscricoes_formacao FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Utilizadores criam as próprias inscrições"
  ON public.inscricoes_formacao FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Utilizadores cancelam as próprias inscrições"
  ON public.inscricoes_formacao FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins gerem todas as inscrições"
  ON public.inscricoes_formacao FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
