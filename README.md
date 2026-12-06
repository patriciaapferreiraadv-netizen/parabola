# Parábola

App de streaming cristão para adultos: **mini filmes** (9 a 20 min) e **séries em temporadas no estilo dorama** (episódios de 8 a 15 min), com reflexão bíblica, diário pessoal e guia para grupos no fim de cada vídeo.

**No ar:** https://parabola-app.pages.dev (Cloudflare Pages, publica sozinho a cada envio para `main`).

Versão 0.1: app web instalável (PWA). Funciona sem nenhuma conta configurada, salvando tudo no aparelho; com o Supabase configurado, ganha login e sincronização entre aparelhos.

## Stack (só planos gratuitos)

| Parte | Ferramenta | Plano |
|---|---|---|
| App | React + TypeScript + Vite, PWA (`vite-plugin-pwa`) | código aberto |
| Login e banco | [Supabase](https://supabase.com) | Free |
| Vídeos | YouTube como **não listado** (player embutido) ou arquivo MP4 | gratuito |
| Hospedagem | [Cloudflare Pages](https://pages.cloudflare.com) | Free (permite uso comercial) |
| Testes e build | GitHub Actions | 2.000 min/mês grátis em repositório privado |

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm test         # testes das regras de conteúdo
npm run build    # gera a pasta dist/
```

## Estrutura

```
src/
  types.ts              modelo de dados (Filme, Serie, Temporada, Episodio, Personagem, preferências)
  data/catalogo.ts      catálogo de exemplo (fictício)
  lib/conteudo.ts       regras: estreias, próximo episódio, continuar, bloqueios do simulador de receita
  lib/estado.tsx        estado do usuário (progresso, lista, diário, avisos, preferências)
  lib/nuvem.ts          sincronização com o Supabase
  components/           pôsteres ilustrados, cartões, player com reflexão no fim
  pages/                Início, Filmes, Séries, Buscar, Minha lista, Perfil, Entrar, detalhes
supabase/migrations/    tabelas dos usuários com Row Level Security
docs/                   guias de publicação e de conteúdo
```

## Como adicionar um vídeo

1. Suba o vídeo no YouTube como **Não listado** e copie o código depois de `watch?v=` (ex.: `dQw4w9WgXcQ`).
2. Em `src/data/catalogo.ts`, no filme ou episódio, acrescente `"video": { "youtube": "CODIGO" }`.
3. Para lançar um episódio numa data, use `"estreia": "AAAA-MM-DD"`. Ele aparece sozinho nesse dia.

Sem vídeo, o player roda em **modo demonstração**.

Veja [docs/publicar.md](docs/publicar.md) para colocar o app no ar.
