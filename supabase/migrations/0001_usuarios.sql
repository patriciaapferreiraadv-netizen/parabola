-- Parábola · dados dos usuários (Supabase, plano Free).
-- O catálogo (filmes, séries, episódios) fica por enquanto em src/data/catalogo.ts.
-- Chaves de conteúdo: 'f:<filme>' ou 'e:<serie>:<temporada>:<episodio>'.

create table public.perfil (
  id uuid primary key references auth.users on delete cascade,
  prefs jsonb not null default '{}'::jsonb,
  -- Diário = dado sensível (convicção religiosa, LGPD art. 5º, II e art. 11). Só vai para a nuvem com consentimento.
  consentimento_diario_em timestamptz,
  criado_em timestamptz not null default now()
);

create table public.progresso (
  usuario_id uuid not null references auth.users on delete cascade,
  chave text not null,
  segundos integer not null default 0 check (segundos >= 0),
  atualizado_em timestamptz not null default now(),
  primary key (usuario_id, chave)
);

create table public.lista (
  usuario_id uuid not null references auth.users on delete cascade,
  chave text not null,
  criado_em timestamptz not null default now(),
  primary key (usuario_id, chave)
);

create table public.anotacao (
  usuario_id uuid not null references auth.users on delete cascade,
  chave text not null,
  texto text not null,
  atualizado_em timestamptz not null default now(),
  primary key (usuario_id, chave)
);

create table public.aviso_serie (
  usuario_id uuid not null references auth.users on delete cascade,
  serie_id text not null,
  primary key (usuario_id, serie_id)
);

-- Cada pessoa só enxerga e altera os próprios dados.
alter table public.perfil enable row level security;
alter table public.progresso enable row level security;
alter table public.lista enable row level security;
alter table public.anotacao enable row level security;
alter table public.aviso_serie enable row level security;

create policy "perfil do dono" on public.perfil for all using (id = auth.uid()) with check (id = auth.uid());
create policy "progresso do dono" on public.progresso for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "lista do dono" on public.lista for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "aviso do dono" on public.aviso_serie for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
-- O diário só pode ser gravado por quem deu o consentimento.
create policy "anotacao do dono" on public.anotacao for all
  using (usuario_id = auth.uid())
  with check (usuario_id = auth.uid() and exists (select 1 from public.perfil p where p.id = auth.uid() and p.consentimento_diario_em is not null));

-- Cria o perfil automaticamente quando alguém se cadastra.
create function public.criar_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfil (id) values (new.id);
  return new;
end $$;
create trigger ao_criar_usuario after insert on auth.users for each row execute function public.criar_perfil();
