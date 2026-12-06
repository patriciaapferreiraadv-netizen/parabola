# Colocar o Parábola no ar (tudo grátis)

## 1. Banco e login: Supabase (plano Free)

1. Crie uma conta em https://supabase.com e um projeto novo (região **South America (São Paulo)**).
2. No projeto, abra **SQL Editor**, cole o conteúdo de `supabase/migrations/0001_usuarios.sql` e clique em **Run**.
3. Em **Authentication > URL Configuration**, coloque o endereço do site (ex.: `https://parabola.pages.dev`) em *Site URL* e em *Redirect URLs*.
4. Copie a *Project URL* (em **Project Settings > Data API**) e a *Publishable key* `sb_publishable_...` (em **Project Settings > API Keys**). Elas vão no passo 2.

Limites do plano Free: 500 MB de banco e 50 mil usuários ativos por mês. O projeto pausa depois de 7 dias sem nenhum acesso (basta reativar no painel).

**E-mails de login:** o envio padrão do Supabase só entrega para os e-mails da equipe do projeto. Para abrir ao público, configure um SMTP gratuito (ex.: Resend, 3.000 e-mails/mês) em **Authentication > Emails > SMTP Settings**.

## 2. Hospedagem: Cloudflare Pages (plano Free)

1. Crie uma conta em https://dash.cloudflare.com.
2. **Workers & Pages > Create > Pages > Connect to Git** e escolha o repositório `parabola`.
3. Configuração do build:
   - Framework preset: **Vite** (ou *None*)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Não precisa de variáveis: a URL e a chave publicável já estão em `.env.production`.
5. **Save and Deploy**. A cada envio para a branch `main`, o site é atualizado sozinho.

## 3. Vídeos: YouTube não listado

Suba cada vídeo como **Não listado** (não aparece em buscas nem no canal) e coloque o código no catálogo, como explica o README. Observação: o player do YouTube mostra a marca do YouTube e pode exibir anúncios se o canal for monetizado. Quando o app crescer, dá para trocar por um serviço de vídeo próprio sem mudar as telas, só o campo `video`.

## Antes de abrir ao público (pendências jurídicas)

- Termos de Uso e Política de Privacidade (o login já pede o aceite, mas os textos ainda não existem).
- Diário pessoal: só vai para a nuvem se a pessoa ligar a opção no Perfil (consentimento específico, LGPD art. 11).
- Selo "Gerado com IA" já aparece em todos os títulos.
